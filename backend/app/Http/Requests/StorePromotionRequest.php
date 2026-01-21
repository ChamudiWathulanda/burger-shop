<?php

namespace App\Http\Requests\Legacy;

use Illuminate\Foundation\Http\FormRequest;

class StorePromotionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|min:2|max:255',

            'code' => 'nullable|string|max:50|unique:promotions,code',

            'type' => 'required|in:percentage,fixed',

            'value' => 'required|numeric|min:0',

            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',

            'is_active' => 'required|boolean',

            'description' => 'nullable|string|max:2000',

            // image upload
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $type = $this->input('type');
            $value = (float) $this->input('value');

            if ($type === 'percentage' && $value > 100) {
                $validator->errors()->add('value', 'Percentage discount cannot be greater than 100.');
            }
        });
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Promotion title is required.',
            'title.min' => 'Title must be at least 2 characters.',

            'code.unique' => 'This promo code is already used.',

            'type.required' => 'Discount type is required.',
            'type.in' => 'Type must be percentage or fixed.',

            'value.required' => 'Discount value is required.',
            'value.numeric' => 'Discount value must be a number.',
            'value.min' => 'Discount value cannot be negative.',

            'ends_at.after_or_equal' => 'End date must be after or equal to start date.',

            'is_active.required' => 'Status is required.',

            'image.image' => 'Uploaded file must be an image.',
            'image.mimes' => 'Image must be jpg, jpeg, png, or webp.',
            'image.max' => 'Image size must be less than 2MB.',
        ];
    }
}
