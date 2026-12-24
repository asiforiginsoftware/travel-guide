@extends('admin.layout')
@section('title', $package->title)
@section('content')
<div class="heading">
    <h1>{{ $package->title }}</h1>
    <a class="button primary" href="{{ route('admin.packages.edit', $package) }}">Edit package</a>
</div>
<div class="panel">
    @if (str_starts_with((string) $package->image, '/storage/')) <img class="cover" src="{{ $package->image }}" alt="Cover image"> @endif
    <dl>
        <dt>Status</dt><dd>{{ ucfirst($package->status) }}</dd>
        <dt>Category</dt><dd>{{ $package->category ?: 'Not set' }}</dd>
        <dt>Dates</dt><dd>{{ $package->dates }}</dd>
        <dt>Price</dt><dd>{{ $package->price }}</dd>
        <dt>Short description</dt><dd>{{ $package->description }}</dd>
        <dt>Full description</dt><dd class="pre">{{ $package->details ?: 'Not set' }}</dd>
        <dt>Features</dt><dd>@foreach ($package->features as $item)<div>{{ $item }}</div>@endforeach</dd>
        <dt>Badges</dt><dd>{{ implode(', ', $package->tags) }}</dd>
    </dl>
</div>
<details class="panel danger">
    <summary>Delete this package</summary>
    <p>This removes the package and its uploaded image. It cannot be undone.</p>
    <form method="post" action="{{ route('admin.packages.destroy', $package) }}">
        @csrf @method('delete')
        <button class="button">Delete permanently</button>
    </form>
</details>
@endsection
