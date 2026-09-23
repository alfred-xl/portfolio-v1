<?php
// database/seeders/DatabaseSeeder.php

namespace Database\Seeders;

use App\Models\About;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin User ────────────────────────────────────────────────────────
        User::firstOrCreate(
            ['email' => 'admin@boatengalfred.dev'],
            [
                'name'     => 'Boateng Alfred',
                'password' => Hash::make('password'), // change on first login
            ]
        );

        // ── About ─────────────────────────────────────────────────────────────
        About::firstOrCreate([], [
            'content' => "I'm a full-stack developer with a deep interest in building scalable digital products — from pixel-perfect interfaces to robust backend architectures. I work across the entire stack: crafting responsive UIs with React and Inertia.js, and engineering reliable server-side systems with Laravel and PHP.\n\nMy mindset is rooted in system design thinking — I care about how applications scale, how data flows, and how infrastructure holds up under real-world demand. Clean code and maintainable architecture are non-negotiable for me.\n\nI've shipped production apps in real estate, marketplace, and security analytics verticals. When I'm not building, I'm thinking about cloud deployment patterns, API design, and how to make systems that developers actually enjoy maintaining.",
        ]);

        // ── Projects ──────────────────────────────────────────────────────────
        $projects = [
            [
                'title'       => '99crib.com',
                'slug'        => '99crib',
                'description' => 'A modern real estate platform built to simplify property discovery and rental transactions across Africa. I architected and built the complete backend infrastructure — API design, relational database modelling, authentication systems, file upload handling, and deployment pipelines. The platform is live and serving real users.',
                'live_url'    => 'https://99crib.com',
                'github_url'  => null,
                'tech_stack'  => ['Laravel', 'PHP', 'React', 'MySQL', 'REST API', 'Azure'],
                'type'        => 'featured',
                'is_featured' => true,
                'sort_order'  => 1,
            ],
            [
                'title'       => 'Nigeria Risk Index',
                'slug'        => 'nigeria-risk-index',
                'description' => 'A data-driven intelligence platform that aggregates and visualises risk indicators across Nigerian states and sectors. Built to serve researchers, investors, and security professionals with structured insights through clean dashboards and a robust data backend.',
                'live_url'    => 'https://nigeriariskindex.com',
                'github_url'  => null,
                'tech_stack'  => ['Laravel', 'React', 'Inertia.js', 'MySQL', 'Data Visualisation'],
                'type'        => 'featured',
                'is_featured' => true,
                'sort_order'  => 2,
            ],
            [
                'title'       => 'Listithub',
                'slug'        => 'listithub',
                'description' => 'A marketplace and community listing platform designed to connect buyers and sellers through organised, category-driven listings. Features smart search, user authentication, listing management, and a clean conversion-focused frontend backed by a structured Laravel API.',
                'live_url'    => 'https://listithub.com',
                'github_url'  => null,
                'tech_stack'  => ['Laravel', 'PHP', 'Inertia.js', 'React', 'Tailwind CSS', 'MySQL'],
                'type'        => 'featured',
                'is_featured' => false,
                'sort_order'  => 3,
            ],
            [
                'title'       => 'Ticketmaster Clone',
                'slug'        => 'ticketmaster-clone',
                'description' => 'A fully functional event discovery and ticketing application built to demonstrate real-world application architecture. Includes event browsing, seat selection UX, and a clean payment flow with a Laravel API powering the React frontend.',
                'live_url'    => null,
                'github_url'  => null,
                'tech_stack'  => ['React', 'Laravel', 'Inertia.js', 'Tailwind CSS', 'MySQL'],
                'type'        => 'demo',
                'is_featured' => false,
                'sort_order'  => 4,
            ],
        ];

        foreach ($projects as $project) {
            Project::firstOrCreate(['slug' => $project['slug']], $project);
        }

        // ── Skills ────────────────────────────────────────────────────────────
        $skills = [
            ['name' => 'Laravel',      'category' => 'backend',   'sort_order' => 1],
            ['name' => 'PHP',          'category' => 'backend',   'sort_order' => 2],
            ['name' => 'React',        'category' => 'frontend',  'sort_order' => 3],
            ['name' => 'Inertia.js',   'category' => 'frontend',  'sort_order' => 4],
            ['name' => 'JavaScript',   'category' => 'frontend',  'sort_order' => 5],
            ['name' => 'Tailwind CSS', 'category' => 'frontend',  'sort_order' => 6],
            ['name' => 'MySQL',        'category' => 'database',  'sort_order' => 7],
            ['name' => 'REST APIs',    'category' => 'backend',   'sort_order' => 8],
            ['name' => 'Git / GitHub', 'category' => 'tools',     'sort_order' => 9],
            ['name' => 'Azure',        'category' => 'cloud',     'sort_order' => 10],
        ];

        foreach ($skills as $skill) {
            Skill::firstOrCreate(['name' => $skill['name']], $skill);
        }

        // ── Social Links ──────────────────────────────────────────────────────
        $links = [
            ['platform' => 'github',   'label' => 'GitHub',   'url' => 'https://github.com/boatengalfred',   'sort_order' => 1],
            ['platform' => 'linkedin', 'label' => 'LinkedIn', 'url' => 'https://linkedin.com/in/boatengalfred', 'sort_order' => 2],
            ['platform' => 'twitter',  'label' => 'Twitter',  'url' => 'https://twitter.com/boatengalfred',  'sort_order' => 3],
        ];

        foreach ($links as $link) {
            SocialLink::firstOrCreate(['platform' => $link['platform']], $link);
        }
    }
}
