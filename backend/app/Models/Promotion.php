<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Promotion extends Model
{
     protected $fillable = [
        'title', 'code', 'type', 'value',
        'image', 'starts_at', 'ends_at',
        'is_active', 'description'
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'is_active' => 'boolean',
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
    ];
}
