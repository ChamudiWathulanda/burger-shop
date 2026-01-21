<?php
namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMenuCategoryRequest;
use App\Http\Requests\UpdateMenuCategoryRequest;
use App\Models\MenuCategory;

class MenuCategoryController extends Controller
{
    public function index()
    {
        return MenuCategory::orderBy('sort_order')->latest()->get();
    }

    public function store(StoreMenuCategoryRequest $request)
    {
        $cat = MenuCategory::create($request->validated());
        return response()->json(['message'=>'Category created','data'=>$cat], 201);
    }

    public function show(MenuCategory $menuCategory)
    {
        return response()->json(['data' => $menuCategory->load('items')]);
    }

    public function update(UpdateMenuCategoryRequest $request, MenuCategory $menuCategory)
    {
        $menuCategory->update($request->validated());
        return response()->json(['message'=>'Category updated','data'=>$menuCategory]);
    }

    public function destroy(MenuCategory $menuCategory)
    {
        $menuCategory->delete();
        return response()->json(['message'=>'Category deleted']);
    }
}
