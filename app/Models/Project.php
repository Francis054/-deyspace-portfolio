<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'position',
        'payload',
    ];

    protected function casts(): array
    {
        return [
            'position' => 'integer',
            'payload' => 'array',
        ];
    }
}
