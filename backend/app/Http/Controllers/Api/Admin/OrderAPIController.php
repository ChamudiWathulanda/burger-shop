<?php
namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateOrderRequest;
use App\Models\Order;

class OrderAPIController extends Controller
{
    public function index()
    {
        $orders = Order::query()
            ->latest()
            ->paginate(10);

        return response()->json($orders);
    }

    public function show(Order $order)
    {
        $order->load('items');

        return response()->json([
            'data' => $order
        ]);
    }

    public function update(UpdateOrderRequest $request, Order $order)
    {
        $order->update($request->validated());

        return response()->json([
            'message' => 'Order updated',
            'data' => $order->fresh()->load('items')
        ]);
    }

    public function destroy(Order $order)
    {
        $order->delete();

        return response()->json([
            'message' => 'Order deleted'
        ]);
    }
}
