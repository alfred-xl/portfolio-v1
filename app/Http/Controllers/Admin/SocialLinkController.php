<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SocialLink;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/SocialLinks/Index', [
            'links' => SocialLink::ordered()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'platform'   => ['required', 'string', 'max:50'],
            'label'      => ['required', 'string', 'max:100'],
            'url'        => ['required', 'url', 'max:500'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        SocialLink::create($request->validated());

        return back()->with('success', 'Social link added.');
    }

    public function update(Request $request, SocialLink $socialLink): RedirectResponse
    {
        $request->validate([
            'platform'   => ['required', 'string', 'max:50'],
            'label'      => ['required', 'string', 'max:100'],
            'url'        => ['required', 'url', 'max:500'],
            'sort_order' => ['integer', 'min:0'],
            'is_visible' => ['boolean'],
        ]);

        $socialLink->update($request->validated());

        return back()->with('success', 'Social link updated.');
    }

    public function destroy(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();

        return back()->with('success', 'Social link removed.');
    }
}
