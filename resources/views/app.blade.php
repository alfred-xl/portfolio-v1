<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Boateng Alfred') }}</title>

    {{-- SEO --}}
    <meta name="description"
        content="Boateng Alfred — Full-stack developer specialising in Laravel, React, and scalable web applications.">
    <meta name="author" content="Boateng Alfred">

    {{-- Open Graph --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Boateng Alfred">
    <meta property="og:title" content="Boateng Alfred — Full-Stack Developer">
    <meta property="og:description" content="Frontend & backend developer. Laravel, React, scalable systems.">
    <meta property="og:image" content="{{ asset('og-image.png') }}">
    <meta property="og:url" content="{{ url('/') }}">
    <meta name="twitter:card" content="summary_large_image">

    {{-- Fonts --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet">

    @routes
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>

<body class="bg-[#2A2529] text-[#F3F0E7] antialiased selection:bg-[#60989B]/35 selection:text-[#F3F0E7]">
    @inertia
</body>

</html>
