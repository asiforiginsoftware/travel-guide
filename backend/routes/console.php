<?php

use Illuminate\Foundation\Inspiring;
use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Validator;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('admin:create {email} {--name=Administrator}', function (string $email) {
    $password = (string) $this->secret('Password (at least 12 characters)');

    $validator = Validator::make(compact('email', 'password'), [
        'email' => ['required', 'email'],
        'password' => ['required', 'min:12'],
    ]);

    if ($validator->fails() || $password !== $this->secret('Confirm password')) {
        $this->error($validator->errors()->first() ?: 'The passwords do not match.');

        return 1;
    }

    $user = User::firstOrNew(['email' => $email]);
    $user->fill(['name' => $this->option('name'), 'password' => $password]);
    $user->is_admin = true;
    $user->save();

    $this->info("Administrator saved: {$email}");
})->purpose('Create an administrator, or reset an administrator password');
