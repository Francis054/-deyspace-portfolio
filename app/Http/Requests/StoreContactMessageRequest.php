<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Log;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Public form: anyone may submit, limited by throttle:5,1 on the route.
        return true;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            // The current contact form has no name field, so name is optional.
            'name' => ['nullable', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'message' => ['required', 'string', 'min:8', 'max:5000'],
            // Honeypot: real visitors leave it empty.
            'website' => ['prohibited'],
        ];
    }

    /**
     * Log validation failures (OWASP: log all input validation failures) without
     * logging the submitted values themselves.
     */
    protected function failedValidation(Validator $validator): void
    {
        Log::notice('contact.validation_failed', [
            'fields' => array_keys($validator->errors()->messages()),
            'honeypot' => $this->filled('website'),
            'ip' => $this->ip(),
        ]);

        parent::failedValidation($validator);
    }
}
