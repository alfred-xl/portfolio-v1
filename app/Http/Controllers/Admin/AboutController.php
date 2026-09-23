<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\About;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/About/Edit', [
            'about' => About::first() ?? new About,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'content' => ['required', 'string', 'min:20'],
            'cv'      => ['nullable', 'file', 'mimes:pdf', 'max:4096'],
        ]);

        $about = About::firstOrNew([]);

        if ($request->hasFile('cv')) {
            if ($about->cv_path) {
                Storage::disk('public')->delete($about->cv_path);
            }
            $data['cv_path'] = $request->file('cv')->store('cv', 'public');
        }

        unset($data['cv']);
        $about->fill($data)->save();

        return back()->with('success', 'About section updated.');
    }
}
