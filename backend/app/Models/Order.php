<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'order_no','customer_name','customer_phone','status',
        'subtotal','discount','total','pickup_time','channel','notes'
    ];

    protected $casts = [
        'pickup_time' => 'datetime',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
