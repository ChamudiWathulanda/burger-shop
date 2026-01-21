<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuCategory;
use App\Models\MenuItem;

class PublicMenuController extends Controller
{
    public function categories()
    {
        return MenuCategory::where('is_active', true)
            ->orderBy('sort_order')
            ->get();
    }

    public function itemsByCategory($categoryId)
    {
        return MenuItem::where('category_id', $categoryId)
            ->where('is_available', true)
            ->get();
    }
}
