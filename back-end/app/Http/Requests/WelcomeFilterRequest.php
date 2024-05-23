<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class WelcomeFilterRequest extends FormRequest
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
            'operation_id' => 'nullable|integer',
            'type_id' => 'nullable|integer',
            'ville_id' => 'nullable|integer',
            'keyword' => 'nullable|string',
            'prixmin' => 'nullable|numeric',
            'prixmax' => 'nullable|numeric',
        ];
    }
}
