<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\About;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SocialLink;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Portfolio/Home', [
            'about'       => About::first(),
            'projects'    => Project::visible()->ordered()->get()->map(fn($p) => [
                'id'          => $p->id,
                'title'       => $p->title,
                'slug'        => $p->slug,
                'description' => $p->description,
                'image_url'   => $p->image_url,
                'live_url'    => $p->live_url,
                'github_url'  => $p->github_url,
                'tech_stack'  => $p->tech_stack ?? [],
                'type'        => $p->type,
                'is_featured' => $p->is_featured,
            ]),
            'skills'      => Skill::visible()->ordered()->get(['id', 'name', 'category']),
            'socialLinks' => SocialLink::visible()->ordered()->get(['platform', 'label', 'url']),
        ]);
    }
}
