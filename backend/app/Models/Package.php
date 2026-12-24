<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'title',
        'dates',
        'price',
        'image',
        'tags',
        'description',
        'features',
    ];

    protected function casts(): array
    {
        return [
            'tags' => 'array',
            'features' => 'array',
        ];
    }
}
