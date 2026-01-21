<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Http\Requests\Admin\StorePromotionRequest;
use App\Http\Requests\Admin\UpdatePromotionRequest;

class PromotionController extends Controller
{
    // GET /api/admin/promotions?search=...&active=1
    public function index(Request $request)
    {
        $q = Promotion::query();

        if ($request->filled('search')) {
            $s = $request->search;
            $q->where('title', 'like', "%{$s}%")
              ->orWhere('code', 'like', "%{$s}%");
        }

        if ($request->filled('active')) {
            $q->where('is_active', (bool)$request->active);
        }

        return response()->json([
            'success' => true,
            'data' => $q->orderByDesc('id')->paginate(10)
        ]);
    }

    public function store(StorePromotionRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('promotions', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $promo = Promotion::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Promotion created successfully.',
            'data' => $promo
        ], 201);
    }

    public function show(Promotion $promotion)
    {
        return response()->json(['success' => true, 'data' => $promotion]);
    }

    public function update(UpdatePromotionRequest $request, Promotion $promotion)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($promotion->image) {
                $old = str_replace('/storage/', '', $promotion->image);
                Storage::disk('public')->delete($old);
            }

            $path = $request->file('image')->store('promotions', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $promotion->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Promotion updated successfully.',
            'data' => $promotion
        ]);
    }

    public function destroy(Promotion $promotion)
    {
        if ($promotion->image) {
            $old = str_replace('/storage/', '', $promotion->image);
            Storage::disk('public')->delete($old);
        }

        $promotion->delete();

        return response()->json(['success' => true, 'message' => 'Promotion deleted successfully.']);
    }

    // ✅ PATCH /api/admin/promotions/{promotion}/toggle
    public function toggle(Promotion $promotion)
    {
        $promotion->is_active = !$promotion->is_active;
        $promotion->save();

        return response()->json([
            'success' => true,
            'message' => 'Promotion status updated.',
            'data' => $promotion
        ]);
    }
}
