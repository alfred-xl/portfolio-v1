<?php

use App\Http\Controllers\Portfolio\HomeController;
use App\Http\Controllers\Portfolio\ContactController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\Admin\AboutController;
use App\Http\Controllers\Admin\SocialLinkController;
use Illuminate\Support\Facades\Route;

// ─── Public Portfolio ─────────────────────────────────────────────────────────
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

// ─── Admin Panel ──────────────────────────────────────────────────────────────
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified'])
    ->group(function () {

        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        // Projects
        Route::resource('projects', ProjectController::class)->except(['show']);
        Route::patch('projects/{project}/toggle-featured', [ProjectController::class, 'toggleFeatured'])
            ->name('projects.toggle-featured');

        // Skills
        Route::resource('skills', SkillController::class)->except(['show', 'create', 'edit']);

        // About
        Route::get('about', [AboutController::class, 'edit'])->name('about.edit');
        Route::put('about', [AboutController::class, 'update'])->name('about.update');

        // Social Links
        Route::resource('social-links', SocialLinkController::class)->except(['show', 'create', 'edit']);
    });

// ─── Auth ─────────────────────────────────────────────────────────────────────
require __DIR__ . '/auth.php';
