<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShowcaseSet extends Model
{
    protected $fillable = [
        'key',
        'style',
        'top',
        'caps_label',
        'items',
    ];

    protected function casts(): array
    {
        return [
            'items' => 'array',
        ];
    }
}
