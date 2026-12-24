<?php

use Carbon\Carbon;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('packages', function (Blueprint $table) {
            $table->string('category')->nullable();
            $table->date('departure_date')->nullable();
            $table->date('return_date')->nullable();
            $table->decimal('price_amount', 12, 2)->nullable();
            $table->string('currency', 3)->nullable();
            $table->text('details')->nullable();
            $table->enum('status', ['draft', 'published'])->default('draft')->index();
            $table->string('image')->nullable()->change();
        });

        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false);
        });

        // Rows that already exist were publicly visible, so they stay published.
        // Structured values are filled only where the stored text states them.
        foreach (DB::table('packages')->get() as $package) {
            $values = ['status' => 'published'];

            if (preg_match('/^(\d{1,2} \w{3} \d{4}) - (\d{1,2} \w{3} \d{4})$/', $package->dates, $m)) {
                $values['departure_date'] = Carbon::createFromFormat('d M Y', $m[1])->toDateString();
                $values['return_date'] = Carbon::createFromFormat('d M Y', $m[2])->toDateString();
            }

            if (preg_match('/^\$([\d,]+(\.\d{1,2})?)$/', $package->price, $m)) {
                $values['price_amount'] = str_replace(',', '', $m[1]);
                $values['currency'] = 'USD';
            }

            DB::table('packages')->where('id', $package->id)->update($values);
        }
    }

    public function down(): void
    {
        Schema::table('users', fn (Blueprint $table) => $table->dropColumn('is_admin'));

        Schema::table('packages', fn (Blueprint $table) => $table->dropColumn([
            'category', 'departure_date', 'return_date', 'price_amount', 'currency', 'details', 'status',
        ]));
    }
};
