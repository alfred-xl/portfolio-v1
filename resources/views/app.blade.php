<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>Boateng Alfred — Full-stack developer</title>

    {{-- SEO --}}
    <meta name="description"
        content="Boateng Alfred is a full-stack developer building web products with Laravel and React, including 99crib and Nigeria Risk Index.">
    <meta name="author" content="Boateng Alfred">
    <meta name="color-scheme" content="light dark">
    <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fafafa">
    <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a">

    {{-- Open Graph --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Boateng Alfred">
    <meta property="og:title" content="Boateng Alfred — Full-stack developer">
    <meta property="og:description"
        content="Full-stack developer building web products with Laravel and React, including 99crib and Nigeria Risk Index.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta name="twitter:card" content="summary">

    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="alternate icon" href="{{ asset('favicon.ico') }}">

    {{-- Fonts for the admin panel only; the homepage uses the system font stack --}}
    @unless (request()->routeIs('home'))
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link
            href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap"
            rel="stylesheet">
    @endunless

    @routes
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead
</head>

<body class="antialiased">
    @inertia
</body>

</html>
