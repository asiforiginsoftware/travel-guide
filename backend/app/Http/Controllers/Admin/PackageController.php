<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class PackageController extends Controller
{
    public function index(): View
    {
        return view('admin.packages.index', [
            'packages' => Package::query()->orderBy('created_at')->orderBy('id')->get(),
        ]);
    }

    public function create(): View
    {
        return view('admin.packages.form', ['package' => new Package(['status' => 'draft', 'currency' => 'USD'])]);
    }

    public function show(Package $package): View
    {
        return view('admin.packages.show', ['package' => $package]);
    }

    public function edit(Package $package): View
    {
        return view('admin.packages.form', ['package' => $package]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $base = Str::slug($data['title']) ?: 'package';
        $id = $base;
        for ($i = 2; Package::query()->whereKey($id)->exists(); $i++) {
            $id = "{$base}-{$i}";
        }

        $this->save($request, new Package(['id' => $id]), $data);

        return redirect()->route('admin.packages.index')->with('status', 'Package created.');
    }

    public function update(Request $request, Package $package): RedirectResponse
    {
        $this->save($request, $package, $this->validated($request));

        return redirect()->route('admin.packages.index')->with('status', 'Package saved.');
    }

    public function publication(Request $request, Package $package): RedirectResponse
    {
        $package->update($request->validate(['status' => ['required', Rule::in(['draft', 'published'])]]));

        return back()->with('status', $package->status === 'published' ? 'Package published.' : 'Package moved to drafts.');
    }

    public function destroy(Package $package): RedirectResponse
    {
        $package->delete();
        $this->deleteUpload($package->image);

        return redirect()->route('admin.packages.index')->with('status', 'Package deleted.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'category' => ['nullable', 'string', 'max:80'],
            'description' => ['required', 'string', 'max:500'],
            'details' => ['nullable', 'string', 'max:5000'],
            'departure_date' => ['nullable', 'date_format:Y-m-d', 'required_with:return_date'],
            'return_date' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:departure_date'],
            'price_amount' => ['nullable', 'numeric', 'min:0', 'max:9999999999', 'decimal:0,2'],
            'currency' => ['nullable', 'required_with:price_amount', Rule::in(array_keys(Package::CURRENCIES))],
            'features' => ['nullable', 'string', 'max:3000'],
            'tags' => ['nullable', 'string', 'max:500'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_image' => ['nullable', 'boolean'],
        ]);
    }

    private function save(Request $request, Package $package, array $data): void
    {
        $lines = fn (?string $text) => array_values(array_unique(array_filter(
            array_map('trim', preg_split('/\R/', $text ?? '')),
            fn (string $line) => $line !== '',
        )));

        foreach (['category', 'details', 'departure_date', 'return_date', 'price_amount', 'currency'] as $field) {
            $data[$field] ??= null;
        }
        $data['features'] = $lines($data['features'] ?? null);
        $data['tags'] = $lines($data['tags'] ?? null);
        if ($data['price_amount'] === null) {
            $data['currency'] = null;
        }

        // `dates` and `price` are the display strings the public API has always returned.
        // Older free text is kept unless structured values replace or clear it.
        if ($data['departure_date'] || $package->departure_date || ! $package->exists) {
            $format = fn (string $date) => Carbon::parse($date)->format('j M Y');
            $data['dates'] = match (true) {
                ! $data['departure_date'] => 'Dates to be confirmed',
                ! $data['return_date'] => 'Departs '.$format($data['departure_date']),
                default => $format($data['departure_date']).' - '.$format($data['return_date']),
            };
        }

        if ($data['price_amount'] !== null || $package->price_amount !== null || ! $package->exists) {
            $amount = (float) $data['price_amount'];
            $data['price'] = $data['price_amount'] === null
                ? 'TBD'
                : Package::CURRENCIES[$data['currency']].number_format($amount, floor($amount) === $amount ? 0 : 2);
        }

        $previous = $package->image;
        if ($request->boolean('remove_image')) {
            $data['image'] = null;
        }
        if ($request->hasFile('cover')) {
            $path = $request->file('cover')->store('packages', 'public');
            abort_if($path === false, 500, 'The image could not be stored.');
            $data['image'] = '/storage/'.$path;
        }
        unset($data['cover'], $data['remove_image']);

        $package->fill($data)->save();

        if ($previous !== $package->image) {
            $this->deleteUpload($previous);
        }
    }

    /** Only files uploaded here are removed; bundled /images files are left alone. */
    private function deleteUpload(?string $image): void
    {
        if ($image && str_starts_with($image, '/storage/packages/')) {
            Storage::disk('public')->delete(Str::after($image, '/storage/'));
        }
    }
}
