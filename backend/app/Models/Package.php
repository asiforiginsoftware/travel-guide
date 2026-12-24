<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    public const CURRENCIES = ['USD' => '$', 'SAR' => 'SAR ', 'INR' => '₹', 'GBP' => '£', 'EUR' => '€', 'AED' => 'AED '];

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id', 'title', 'dates', 'price', 'image', 'tags', 'description', 'features',
        'category', 'departure_date', 'return_date', 'price_amount', 'currency', 'details', 'status',
    ];

    protected function casts(): array
    {
        return [
            'tags' => 'array',
            'features' => 'array',
            'departure_date' => 'date:Y-m-d',
            'return_date' => 'date:Y-m-d',
        ];
    }

    public function scopePublished(Builder $query): void
    {
        $query->where('status', 'published');
    }
}
