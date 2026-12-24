@extends('admin.layout')
@section('title', $package->exists ? 'Edit package' : 'New package')
@section('content')
<h1>{{ $package->exists ? 'Edit package' : 'New package' }}</h1>
<form class="panel grid" method="post" enctype="multipart/form-data"
      action="{{ $package->exists ? route('admin.packages.update', $package) : route('admin.packages.store') }}">
    @csrf
    @if ($package->exists) @method('put') @endif

    <label class="wide">Package name <input name="title" value="{{ old('title', $package->title) }}" required maxlength="150"></label>
    <label>Category <input name="category" value="{{ old('category', $package->category) }}" maxlength="80"></label>
    <label>Publication status
        <select name="status">
            @foreach (['draft' => 'Draft (hidden)', 'published' => 'Published'] as $value => $text)
                <option value="{{ $value }}" @selected(old('status', $package->status) === $value)>{{ $text }}</option>
            @endforeach
        </select>
    </label>
    <label>Departure date <input type="date" name="departure_date" value="{{ old('departure_date', $package->departure_date?->format('Y-m-d')) }}"></label>
    <label>Return date <input type="date" name="return_date" value="{{ old('return_date', $package->return_date?->format('Y-m-d')) }}"></label>
    <label>Price per person <input type="number" name="price_amount" min="0" step="0.01" value="{{ old('price_amount', $package->price_amount) }}"></label>
    <label>Currency
        <select name="currency">
            @foreach (array_keys(\App\Models\Package::CURRENCIES) as $code)
                <option @selected(old('currency', $package->currency ?? 'USD') === $code)>{{ $code }}</option>
            @endforeach
        </select>
    </label>
    <label class="wide">Short description <textarea name="description" rows="2" required maxlength="500">{{ old('description', $package->description) }}</textarea></label>
    <label class="wide">Full description <textarea name="details" rows="6" maxlength="5000">{{ old('details', $package->details) }}</textarea></label>
    <label>Features, one per line <textarea name="features" rows="5">{{ old('features', implode("\n", $package->features ?? [])) }}</textarea></label>
    <label>Badges, one per line <textarea name="tags" rows="5">{{ old('tags', implode("\n", $package->tags ?? [])) }}</textarea></label>
    <div class="wide">
        <label>Cover image (JPG, PNG or WebP, up to 5 MB) <input type="file" name="cover" accept="image/jpeg,image/png,image/webp"></label>
        @if (str_starts_with((string) $package->image, '/storage/'))
            <img class="cover" src="{{ $package->image }}" alt="Current cover image">
            <label class="check"><input type="checkbox" name="remove_image" value="1"> Remove current image</label>
        @endif
    </div>
    <div class="wide actions">
        <button class="button primary">Save package</button>
        <a href="{{ route('admin.packages.index') }}">Cancel</a>
    </div>
</form>
@endsection
