<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        $packages = Package::query()
            ->published()
            ->orderBy('created_at')
            ->orderBy('id')
            ->get()
            ->map(fn (Package $package): array => $this->serializePackage($package));

        return response()->json($packages);
    }

    public function show(string $id): JsonResponse
    {
        return response()->json($this->serializePackage(Package::query()->published()->findOrFail($id)));
    }

    private function serializePackage(Package $package): array
    {
        $attributes = $package->toArray();

        // Admin uploads live on the public disk, not among the frontend assets.
        if (str_starts_with((string) $package->image, '/storage/packages/')
            && Storage::disk('public')->exists(Str::after($package->image, '/storage/'))) {
            return $attributes;
        }

        $assetRoot = realpath(config('packages.asset_directory'));
        $imagePath = $assetRoot === false
            ? false
            : realpath($assetRoot.DIRECTORY_SEPARATOR.ltrim((string) $package->image, '/'));

        $hasPublicImage = $assetRoot !== false
            && $package->image !== null
            && $imagePath !== false
            && str_starts_with($imagePath, $assetRoot.DIRECTORY_SEPARATOR)
            && is_file($imagePath);

        if (! $hasPublicImage) {
            $attributes['image'] = config('packages.image_fallback');
        }

        return $attributes;
    }
}
