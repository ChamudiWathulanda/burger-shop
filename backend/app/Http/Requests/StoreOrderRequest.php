<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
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
            
            'customer_name'  => ['required','string','max:100'],
            'customer_phone' => ['required','string','max:20'],

            'pickup_time'    => ['nullable','date'],
            'notes'          => ['nullable','string','max:1000'],

            'items'                  => ['required','array','min:1'],
            'items.*.menu_item_id'   => ['required','integer','exists:menu_items,id'],
            'items.*.qty'            => ['required','integer','min:1','max:50'],
        
        ];
    }
}
