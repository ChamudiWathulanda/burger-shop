<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\Admin\AdminAuthAPIController;
use App\Http\Controllers\Api\Admin\CustomerAPIController;
use App\Http\Controllers\Api\Admin\DetailsAPIController;
use App\Http\Controllers\Api\PublicOrderController;
use App\Http\Controllers\Api\Admin\OrderAPIController;
use App\Http\Controllers\Api\PublicMenuController;
use App\Http\Controllers\Api\Admin\MenuCategoryController;
use App\Http\Controllers\Api\Admin\MenuItemController;
use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\Api\Admin\PromotionController;
use App\Http\Controllers\Api\PublicReservationController;


use Illuminate\Http\Request;

Route::options('{any}', function () {
    return response()->json([], 204);
})->where('any', '.*');


Route::prefix('admin')->group(function () {

    // Admin login
    Route::post('login', [AdminAuthAPIController::class, 'login'])
        ->name('admin.login');

    Route::middleware('auth:sanctum')->group(function () {

        // Admin auth
        Route::post('logout', [AdminAuthAPIController::class, 'logout'])
            ->name('admin.logout');

        Route::get('profile', [AdminAuthAPIController::class, 'profile'])
            ->name('admin.profile');

        Route::put('profile', [AdminAuthAPIController::class, 'updateProfile'])
            ->name('admin.updateProfile');

        // Dashboard
        Route::get('dashboard', function () {
            return response()->json(['message' => 'Welcome to Admin Dashboard']);
        })->name('admin.dashboard');

        // =========================
        // Customer Management
        // =========================
        Route::apiResource('customers', CustomerAPIController::class);

        // =========================
        // Shop Details Management
        // =========================
        Route::apiResource('details', DetailsAPIController::class);

        // =========================
        // Order Management (Admin)
        // =========================
        Route::apiResource('orders', OrderAPIController::class);

        // =========================
        // Product Management (Admin) ✅ NEW
        // =========================
        Route::apiResource('products', ProductController::class);

        Route::apiResource('promotions', PromotionController::class);
        Route::patch('promotions/{promotion}/toggle', [PromotionController::class, 'toggle']);

    });
});


// =========================
// Public API routes
// =========================

// Public order place (customer)
Route::post('orders', [PublicOrderController::class, 'store'])
    ->withoutMiddleware([\Illuminate\Foundation\Http\Middleware\VerifyCsrfToken::class])
    ->name('orders.store');


// Public menu
Route::get('menu/categories', [PublicMenuController::class, 'categories'])
    ->name('menu.categories');

Route::get('menu/categories/{id}/items', [PublicMenuController::class, 'itemsByCategory'])
    ->name('menu.categories.items');


// =========================
// Admin menu management
// =========================
Route::prefix('admin')->group(function () {
    Route::middleware('auth:sanctum')->group(function () {

        Route::apiResource('menu-categories', MenuCategoryController::class);
        Route::apiResource('menu-items', MenuItemController::class);

    });
});

Route::post('reservations', [PublicReservationController::class, 'store'])
    ->name('reservations.store');