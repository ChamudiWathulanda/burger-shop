<?php

namespace App\Http\Requests\Legacy;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // admin middleware handles access
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|min:2|max:255',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string|max:100',
            'description' => 'nullable|string|max:1000',

            'is_available' => 'required|boolean',
            'is_new' => 'nullable|boolean',
            'is_featured' => 'nullable|boolean',

            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Product name is required.',
            'name.min' => 'Product name must be at least 2 characters.',
            'price.required' => 'Price is required.',
            'price.numeric' => 'Price must be a valid number.',
            'price.min' => 'Price cannot be negative.',

            'category.required' => 'Category is required.',
            'is_available.required' => 'Availability status is required.',

            'image.required' => 'Product image is required.',
            'image.image' => 'Uploaded file must be an image.',
            'image.mimes' => 'Image must be jpg, jpeg, png, or webp.',
            'image.max' => 'Image size must be less than 2MB.',
        ];
    }
}
