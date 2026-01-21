<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name','price','image','description','category',
        'is_available','is_new','is_featured'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_available' => 'boolean',
        'is_new' => 'boolean',
        'is_featured' => 'boolean',
    ];
}
