<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\MenuItem;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PublicOrderController extends Controller
{
    public function store(StoreOrderRequest $request)
    {
        $data = $request->validated();

        $order = DB::transaction(function () use ($data) {

            $orderNo = 'ORD-' . now()->format('Ymd') . '-' . Str::upper(Str::random(6));

            $order = Order::create([
                'order_no'       => $orderNo,
                'customer_name'  => $data['customer_name'],
                'customer_phone' => $data['customer_phone'],
                'pickup_time'    => $data['pickup_time'] ?? null,
                'notes'          => $data['notes'] ?? null,
                'status'         => 'pending',
                'channel'        => 'WEB',
            ]);

            $subtotal = 0;

            foreach ($data['items'] as $i) {
                $menuItem = MenuItem::query()->findOrFail($i['menu_item_id']);

                $qty = (int) $i['qty'];
                $lineTotal = (float) $menuItem->price * $qty;

                OrderItem::create([
                    'order_id'     => $order->id,
                    'menu_item_id' => $menuItem->id,
                    'item_name'    => $menuItem->name,
                    'unit_price'   => $menuItem->price,
                    'qty'          => $qty,
                    'line_total'   => $lineTotal,
                ]);

                $subtotal += $lineTotal;
            }

            $discount = 0; // later promo codes
            $total = $subtotal - $discount;

            $order->update([
                'subtotal' => $subtotal,
                'discount' => $discount,
                'total'    => $total,
            ]);

            return $order->load('items');
        });

        return response()->json([
            'message' => 'Order placed successfully',
            'data' => $order,
        ], 201);
    }
}
