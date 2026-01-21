<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateOrderRequest extends FormRequest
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
            'status'      => ['sometimes','in:pending,preparing,ready,completed,cancelled'],
            'pickup_time' => ['sometimes','nullable','date'],
            'notes'       => ['sometimes','nullable','string','max:1000'],

            // optional: allow admin to update customer fields too
            'customer_name'  => ['sometimes','string','max:100'],
            'customer_phone' => ['sometimes','string','max:20'],
        ];
    }
}
