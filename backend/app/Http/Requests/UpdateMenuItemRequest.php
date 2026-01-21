<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMenuItemRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
{
    return [
        'category_id' => ['sometimes','exists:menu_categories,id'],
        'name' => ['sometimes','string','max:120'],
        'price' => ['sometimes','numeric','min:0'],
        'image' => ['sometimes','nullable','string','max:255'],
        'description' => ['sometimes','nullable','string','max:1000'],
        'is_available' => ['sometimes','boolean'],
    ];
}

}
