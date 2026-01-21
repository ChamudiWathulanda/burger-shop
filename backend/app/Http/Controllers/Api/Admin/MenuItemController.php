<?php
namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMenuItemRequest;
use App\Http\Requests\UpdateMenuItemRequest;
use App\Models\MenuItem;

class MenuItemController extends Controller
{
    public function index()
    {
        // ?category_id=1 filter support
        $q = MenuItem::query()->with('category');

        if (request()->filled('category_id')) {
            $q->where('category_id', request('category_id'));
        }

        return $q->latest()->paginate(10);
    }

    public function store(StoreMenuItemRequest $request)
    {
        $item = MenuItem::create($request->validated());
        return response()->json(['message'=>'Item created','data'=>$item], 201);
    }

    public function show(MenuItem $menuItem)
    {
        return response()->json(['data' => $menuItem->load('category')]);
    }

    public function update(UpdateMenuItemRequest $request, MenuItem $menuItem)
    {
        $menuItem->update($request->validated());
        return response()->json(['message'=>'Item updated','data'=>$menuItem]);
    }

    public function destroy(MenuItem $menuItem)
    {
        $menuItem->delete();
        return response()->json(['message'=>'Item deleted']);
    }
}
