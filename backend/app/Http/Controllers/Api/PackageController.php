<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\JsonResponse;

class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        $packages = Package::query()
            ->orderBy('created_at')
            ->get()
            ->map(fn (Package $package): array => $this->serializePackage($package));

        return response()->json($packages);
    }

    public function show(string $id): JsonResponse
    {
        return response()->json($this->serializePackage(Package::query()->findOrFail($id)));
    }

    private function serializePackage(Package $package): array
    {
        $attributes = $package->toArray();
        $assetRoot = realpath(config('packages.asset_directory'));
        $imagePath = $assetRoot === false
            ? false
            : realpath($assetRoot.DIRECTORY_SEPARATOR.ltrim($package->image, '/'));

        $hasPublicImage = $assetRoot !== false
            && $imagePath !== false
            && str_starts_with($imagePath, $assetRoot.DIRECTORY_SEPARATOR)
            && is_file($imagePath);

        if (! $hasPublicImage) {
            $attributes['image'] = config('packages.image_fallback');
        }

        return $attributes;
    }
}
