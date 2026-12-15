<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactMessageController extends Controller
{
    /**
     * Store a contact message. Nothing is emailed.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            // The current contact form has no name field, so name is optional.
            'name' => ['nullable', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'message' => ['required', 'string', 'min:8', 'max:5000'],
            // Honeypot: real visitors leave it empty.
            'website' => ['prohibited'],
        ]);

        ContactMessage::create([
            'name' => $validated['name'] ?? null,
            'email' => $validated['email'],
            'message' => $validated['message'],
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Message stored.',
        ], 201);
    }
}
