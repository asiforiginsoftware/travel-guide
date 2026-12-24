@extends('admin.layout')
@section('title', 'Packages')
@section('content')
<div class="heading">
    <h1>Packages</h1>
    <a class="button primary" href="{{ route('admin.packages.create') }}">New package</a>
</div>
<div class="panel scroll">
    <table>
        <thead><tr><th>Package</th><th>Dates</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
        @forelse ($packages as $package)
            <tr>
                <td><strong>{{ $package->title }}</strong><small>{{ $package->category }}</small></td>
                <td>{{ $package->dates }}</td>
                <td>{{ $package->price }}</td>
                <td><span class="state {{ $package->status }}">{{ ucfirst($package->status) }}</span></td>
                <td class="actions">
                    <a href="{{ route('admin.packages.show', $package) }}">View</a>
                    <a href="{{ route('admin.packages.edit', $package) }}">Edit</a>
                    <form method="post" action="{{ route('admin.packages.publication', $package) }}">
                        @csrf @method('patch')
                        <input type="hidden" name="status" value="{{ $package->status === 'published' ? 'draft' : 'published' }}">
                        <button class="link">{{ $package->status === 'published' ? 'Unpublish' : 'Publish' }}</button>
                    </form>
                </td>
            </tr>
        @empty
            <tr><td colspan="5">No packages yet. Create the first one with “New package”.</td></tr>
        @endforelse
        </tbody>
    </table>
</div>
@endsection
