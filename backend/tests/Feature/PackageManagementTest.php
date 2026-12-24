<?php

namespace Tests\Feature;

use App\Models\Package;
use App\Models\User;
use Database\Seeders\PackageSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PackageManagementTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        $user = User::factory()->create();
        $user->forceFill(['is_admin' => true])->save();

        return $user;
    }

    private function form(array $overrides = []): array
    {
        return [
            'title' => 'Ramadan Umrah', 'description' => 'Short text', 'details' => 'Long text', 'category' => 'Umrah',
            'departure_date' => '2027-02-10', 'return_date' => '2027-02-20', 'price_amount' => '1850.50', 'currency' => 'SAR',
            'features' => "Hotel\nVisa\n\nVisa", 'tags' => "Ramadan", 'status' => 'draft', ...$overrides,
        ];
    }

    private function fakeImage(string $filename): UploadedFile
    {
        $content = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jU2kAAAAASUVORK5CYII=', true);
        if ($content === false) {
            throw new \RuntimeException('The PNG test fixture is invalid.');
        }

        return UploadedFile::fake()->createWithContent($filename, $content);
    }

    public function test_seeded_packages_keep_their_content(): void
    {
        $this->seed(PackageSeeder::class);

        $this->getJson('/api/packages')->assertOk()->assertJsonCount(4);
        $this->getJson('/api/packages/umrah-vip')->assertJson(['price' => '$2,400', 'dates' => '10 Feb 2026 - 18 Feb 2026']);
        $this->getJson('/api/packages/umrah-economy')->assertJson(['price' => 'TBD', 'departure_date' => null]);
    }

    public function test_guests_and_non_admins_cannot_manage_packages(): void
    {
        $this->seed(PackageSeeder::class);
        $requests = [
            ['get', '/admin/packages'], ['get', '/admin/packages/create'], ['post', '/admin/packages'],
            ['get', '/admin/packages/umrah-vip'], ['get', '/admin/packages/umrah-vip/edit'],
            ['put', '/admin/packages/umrah-vip'], ['patch', '/admin/packages/umrah-vip/publication'],
            ['delete', '/admin/packages/umrah-vip'],
        ];

        foreach ($requests as [$method, $url]) {
            $this->{$method}($url)->assertRedirect('/admin/login');
        }

        $this->actingAs(User::factory()->create());
        foreach ($requests as [$method, $url]) {
            $this->{$method}($url)->assertForbidden();
        }

        $this->assertDatabaseCount('packages', 4);
    }

    public function test_only_admins_can_sign_in(): void
    {
        $this->post('/admin/login', ['email' => User::factory()->create()->email, 'password' => 'password'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();

        $admin = $this->admin();
        $this->post('/admin/login', ['email' => $admin->email, 'password' => 'password'])->assertRedirect('/admin/packages');
        $this->assertAuthenticatedAs($admin);
    }

    public function test_create_publish_edit_and_delete_with_images(): void
    {
        Storage::fake('public');
        $this->actingAs($this->admin());

        $this->post('/admin/packages', $this->form(['cover' => $this->fakeImage('a.png')]))
            ->assertSessionHasNoErrors()->assertRedirect('/admin/packages');
        $package = Package::findOrFail('ramadan-umrah');
        $first = str_replace('/storage/', '', $package->image);
        Storage::disk('public')->assertExists($first);
        $this->assertSame(['Hotel', 'Visa'], $package->features);
        $this->getJson('/api/packages')->assertJsonCount(0);
        $this->getJson('/api/packages/ramadan-umrah')->assertNotFound();

        $this->patch('/admin/packages/ramadan-umrah/publication', ['status' => 'published']);
        $this->getJson('/api/packages/ramadan-umrah')->assertOk()
            ->assertJson(['price' => 'SAR 1,850.50', 'dates' => '10 Feb 2027 - 20 Feb 2027', 'details' => 'Long text']);

        foreach (['/admin/packages', '/admin/packages/create', '/admin/packages/ramadan-umrah', '/admin/packages/ramadan-umrah/edit'] as $url) {
            $this->get($url)->assertOk();
        }

        $this->put('/admin/packages/ramadan-umrah', $this->form([
            'status' => 'published', 'price_amount' => '2000', 'departure_date' => '', 'return_date' => '',
            'cover' => $this->fakeImage('b.png'),
        ]))->assertSessionHasNoErrors();
        $package->refresh();
        $this->assertSame(['SAR 2,000', 'Dates to be confirmed'], [$package->price, $package->dates]);
        Storage::disk('public')->assertMissing($first);
        $second = str_replace('/storage/', '', $package->image);
        Storage::disk('public')->assertExists($second);

        $this->delete('/admin/packages/ramadan-umrah')->assertRedirect('/admin/packages');
        $this->assertDatabaseMissing('packages', ['id' => 'ramadan-umrah']);
        Storage::disk('public')->assertMissing($second);
    }

    public function test_invalid_input_is_rejected(): void
    {
        Storage::fake('public');
        $this->actingAs($this->admin());

        $this->post('/admin/packages', $this->form([
            'title' => '', 'return_date' => '2027-01-01', 'price_amount' => '-1', 'currency' => 'XXX',
            'cover' => UploadedFile::fake()->create('x.php', 10, 'text/x-php'),
        ]))->assertSessionHasErrors(['title', 'return_date', 'price_amount', 'currency', 'cover']);

        $this->assertDatabaseCount('packages', 0);
    }
}
