<?php

namespace App\Http\Requests\Legacy;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePromotionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $promotionId = $this->route('promotion'); // Route model binding

        return [
            'title' => 'sometimes|required|string|min:2|max:255',

            'code' => 'nullable|string|max:50|unique:promotions,code,' . $promotionId,

            'type' => 'sometimes|required|in:percentage,fixed',

            'value' => 'sometimes|required|numeric|min:0',

            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',

            'is_active' => 'sometimes|required|boolean',

            'description' => 'nullable|string|max:2000',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $type = $this->input('type');
            $value = $this->has('value') ? (float) $this->input('value') : null;

            if ($type === 'percentage' && $value !== null && $value > 100) {
                $validator->errors()->add('value', 'Percentage discount cannot be greater than 100.');
            }
        });
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Promotion title is required.',
            'code.unique' => 'This promo code is already used.',
            'type.in' => 'Type must be percentage or fixed.',
            'ends_at.after_or_equal' => 'End date must be after or equal to start date.',
            'is_active.required' => 'Status is required.',
        ];
    }
}
