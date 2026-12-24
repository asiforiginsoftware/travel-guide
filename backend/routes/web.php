<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\PackageController;
use App\Http\Middleware\EnsureAdmin;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('admin')->group(function () {
    Route::get('/login', [AuthController::class, 'create'])->middleware('guest')->name('login');
    Route::post('/login', [AuthController::class, 'store'])->middleware(['guest', 'throttle:5,1']);

    Route::middleware(['auth', EnsureAdmin::class])->group(function () {
        Route::redirect('/', '/admin/packages');
        Route::post('/logout', [AuthController::class, 'destroy'])->name('logout');
        Route::resource('packages', PackageController::class)->names('admin.packages');
        Route::patch('/packages/{package}/publication', [PackageController::class, 'publication'])->name('admin.packages.publication');
    });
});
