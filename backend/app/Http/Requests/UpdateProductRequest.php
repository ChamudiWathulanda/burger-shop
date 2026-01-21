<?php

namespace App\Http\Requests\Legacy;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'sometimes|required|string|min:2|max:255',
            'price' => 'sometimes|required|numeric|min:0',
            'category' => 'sometimes|required|string|max:100',
            'description' => 'nullable|string|max:1000',

            'is_available' => 'sometimes|required|boolean',
            'is_new' => 'nullable|boolean',
            'is_featured' => 'nullable|boolean',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Product name is required.',
            'price.required' => 'Price is required.',
            'price.numeric' => 'Price must be a valid number.',
            'image.image' => 'Uploaded file must be an image.',
            'image.mimes' => 'Image must be jpg, jpeg, png, or webp.',
        ];
    }
}
