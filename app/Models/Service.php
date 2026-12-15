<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'position',
        'number',
        'chip',
        'title',
        'description',
        'meta',
        'variant',
        'rain',
    ];

    protected function casts(): array
    {
        return [
            'position' => 'integer',
            'rain' => 'array',
        ];
    }
}
