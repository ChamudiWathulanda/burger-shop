<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuCategory;
use App\Models\MenuItem;

class PublicMenuController extends Controller
{
    public function categories()
    {
        // ✅ Only return what frontend needs
        return response()->json(
            MenuCategory::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(['id', 'name'])
        );
    }

    public function itemsByCategory($categoryId)
    {
        // ✅ Return items + category name (frontend filter එකට easy)
        $category = MenuCategory::select('id', 'name')
            ->where('is_active', true)
            ->findOrFail($categoryId);

        $items = MenuItem::query()
            ->where('category_id', $categoryId)
            ->where('is_available', true)
            ->orderByDesc('id')
            ->get(['id', 'name', 'description', 'price', 'category_id', 'image'])
            ->map(function ($i) use ($category) {
                return [
                    'id' => $i->id,
                    'name' => $i->name,
                    'description' => $i->description,
                    'price' => (float) $i->price,
                    'category' => $category->name,      // ✅ important
                    'category_id' => $i->category_id,
                    'image' => $i->image,               // later full URL
                ];
            });

        return response()->json($items);
    }
}
