<?php

namespace Tests\Feature;

use App\Models\Package;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PackageApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_packages_endpoint_returns_the_fields_used_by_the_frontend(): void
    {
        config()->set('packages.image_fallback', '/umrah-package.jpg');

        Package::query()->create([
            'id' => 'umrah-vip',
            'title' => 'Umrah VIP Package',
            'dates' => '10 Feb 2026 - 18 Feb 2026',
            'price' => '$2,400',
            'image' => '/images/vip.jpg',
            'tags' => ['Private Transfer'],
            'description' => 'Package description.',
            'features' => ['Private transfer'],
            'status' => 'published',
        ]);

        Package::query()->create([
            'id' => 'umrah-standard',
            'title' => 'Umrah Standard Package',
            'dates' => 'Dates to be confirmed',
            'price' => 'TBD',
            'image' => '/hajj-package.jpg',
            'tags' => ['Standard'],
            'description' => 'Package description.',
            'features' => ['Guidance'],
            'status' => 'published',
        ]);

        $this->getJson('/api/packages')
            ->assertOk()
            ->assertJsonFragment([
                'id' => 'umrah-vip',
                'title' => 'Umrah VIP Package',
                'image' => '/umrah-package.jpg',
                'tags' => ['Private Transfer'],
                'features' => ['Private transfer'],
            ])
            ->assertJsonFragment([
                'id' => 'umrah-standard',
                'image' => '/hajj-package.jpg',
            ]);
    }
}
