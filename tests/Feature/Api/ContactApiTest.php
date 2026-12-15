<?php

namespace Tests\Feature\Api;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class ContactApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        RateLimiter::clear($this->throttleKey());
    }

    private function throttleKey(): string
    {
        return md5('contact'.'127.0.0.1');
    }

    /**
     * @return array<string, string>
     */
    private function validPayload(array $overrides = []): array
    {
        return array_merge([
            'name' => 'Test Visitor',
            'email' => 'visitor@example.com',
            'message' => 'Hello Francis, I would like to talk about a role.',
            'website' => '',
        ], $overrides);
    }

    public function test_valid_message_is_stored_and_returns_201(): void
    {
        Mail::fake();

        $this->postJson('/api/v1/contact', $this->validPayload())
            ->assertCreated()
            ->assertJsonPath('message', 'Message stored.');

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Test Visitor',
            'email' => 'visitor@example.com',
        ]);
        Mail::assertNothingSent();
    }

    public function test_name_is_optional_because_the_form_has_no_name_field(): void
    {
        $payload = $this->validPayload();
        unset($payload['name']);

        $this->postJson('/api/v1/contact', $payload)->assertCreated();

        $this->assertNull(ContactMessage::first()->name);
    }

    public function test_email_and_message_are_required(): void
    {
        $this->postJson('/api/v1/contact', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'message']);

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_email_must_be_valid_and_message_long_enough(): void
    {
        $this->postJson('/api/v1/contact', $this->validPayload(['email' => 'not-an-email', 'message' => 'short']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'message']);
    }

    public function test_name_must_be_a_string_of_at_most_100_characters(): void
    {
        $this->postJson('/api/v1/contact', $this->validPayload(['name' => str_repeat('a', 101)]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name']);
    }

    public function test_filled_honeypot_is_rejected(): void
    {
        $this->postJson('/api/v1/contact', $this->validPayload(['website' => 'http://spam.example']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['website']);

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_contact_is_throttled_to_five_requests_per_minute(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/v1/contact', $this->validPayload())->assertCreated();
        }

        $this->postJson('/api/v1/contact', $this->validPayload())
            ->assertStatus(429)
            ->assertHeader('Retry-After');

        $this->assertDatabaseCount('contact_messages', 5);
    }
}
