<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Homepage content lives in resources/js/data/portfolio.js.
     */
    public function index(): Response
    {
        return Inertia::render('Portfolio/Home');
    }
}
