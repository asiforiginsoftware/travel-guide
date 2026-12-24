<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>@yield('title') | Travel Guide admin</title>
    <link rel="stylesheet" href="{{ asset('admin.css') }}">
</head>
<body>
    <header class="bar">
        <span class="brand">Travel Guide</span>
        @auth
            <nav>
                <a href="{{ route('admin.packages.index') }}">Packages</a>
                <form method="post" action="{{ route('logout') }}">@csrf<button class="link">Sign out</button></form>
            </nav>
        @endauth
    </header>
    <main>
        @if (session('status')) <p class="notice" role="status">{{ session('status') }}</p> @endif
        @if ($errors->any())
            <div class="notice error" role="alert">@foreach ($errors->all() as $error)<p>{{ $error }}</p>@endforeach</div>
        @endif
        @yield('content')
    </main>
</body>
</html>
