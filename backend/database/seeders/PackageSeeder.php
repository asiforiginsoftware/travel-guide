<?php

namespace Database\Seeders;

use App\Models\Package;
use Illuminate\Database\Seeder;

class PackageSeeder extends Seeder
{
    public function run(): void
    {
        $packages = [
            [
                'id' => 'umrah-vip',
                'title' => 'Umrah VIP Package',
                'dates' => '10 Feb 2026 - 18 Feb 2026',
                'price' => '$2,400',
                'departure_date' => '2026-02-10',
                'return_date' => '2026-02-18',
                'price_amount' => 2400,
                'currency' => 'USD',
                'image' => '/images/vip.jpg',
                'tags' => ['Private Transfer', 'Haram View', 'Direct Flight'],
                'description' => 'Tailored for pilgrims seeking maximum proximity and unhurried logistics.',
                'features' => [
                    'Al Safwa Royal Suite (5-Stars)',
                    'Private Dining & Concierge',
                    'Direct Business Class',
                ],
            ],
            [
                'id' => 'umrah-economy',
                'title' => 'Umrah Economy Package (Sample)',
                'dates' => 'Dates to be confirmed',
                'price' => 'TBD',
                'image' => '/images/umrah-economy.jpg',
                'tags' => ['Economy', 'Group Departure', 'Umrah'],
                'description' => 'Sample listing. Replace with confirmed itinerary and inclusions before publishing.',
                'features' => [
                    'Accommodation to be confirmed',
                    'Transport to be confirmed',
                    'Visa support details to be confirmed',
                ],
            ],
            [
                'id' => 'umrah-standard',
                'title' => 'Umrah Standard Package (Sample)',
                'dates' => 'Dates to be confirmed',
                'price' => 'TBD',
                'image' => '/images/umrah-standard.jpg',
                'tags' => ['Standard', 'Guided Journey', 'Umrah'],
                'description' => 'Sample listing. Add confirmed travel dates, hotels, and package pricing.',
                'features' => [
                    'Hotel options to be confirmed',
                    'Guidance details to be confirmed',
                    'Transfers to be confirmed',
                ],
            ],
            [
                'id' => 'umrah-family',
                'title' => 'Umrah Family Package (Sample)',
                'dates' => 'Dates to be confirmed',
                'price' => 'TBD',
                'image' => '/images/umrah-family.jpg',
                'tags' => ['Family', 'Flexible Itinerary', 'Umrah'],
                'description' => 'Sample listing. Replace with confirmed family itinerary and pricing before publishing.',
                'features' => [
                    'Family room options to be confirmed',
                    'Departure dates to be confirmed',
                    'Transfer arrangements to be confirmed',
                ],
            ],
        ];

        foreach ($packages as $package) {
            Package::query()->firstOrCreate(['id' => $package['id']], [...$package, 'status' => 'published']);
        }
    }
}
