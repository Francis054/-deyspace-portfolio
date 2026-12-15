<?php

namespace Tests\Feature\Api;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Log;
use Mockery;
use Tests\TestCase;

class ContactSecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_validation_failures_are_logged_without_the_submitted_values(): void
    {
        Log::spy();

        $this->postJson('/api/v1/contact', [
            'email' => 'not-an-email',
            'message' => 'secret-body-text',
            'website' => 'http://spam.example',
        ])->assertUnprocessable();

        Log::shouldHaveReceived('notice')->once()->with('contact.validation_failed', Mockery::on(
            function (array $context): bool {
                $json = json_encode($context);

                return in_array('email', $context['fields'], true)
                    && in_array('website', $context['fields'], true)
                    && $context['honeypot'] === true
                    && ! str_contains($json, 'secret-body-text')
                    && ! str_contains($json, 'not-an-email');
            }
        ));
        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_extra_fields_cannot_be_mass_assigned(): void
    {
        $this->postJson('/api/v1/contact', [
            'email' => 'visitor@example.com',
            'message' => 'Hello Francis, a role question.',
            'ip_address' => '203.0.113.9',
            'id' => 999,
            'created_at' => '2000-01-01 00:00:00',
        ])->assertCreated();

        $stored = ContactMessage::sole();
        $this->assertSame('127.0.0.1', $stored->ip_address);
        $this->assertNotSame(999, $stored->id);
        $this->assertNotSame('2000', $stored->created_at->format('Y'));
    }

    public function test_oversized_input_is_rejected(): void
    {
        $this->postJson('/api/v1/contact', [
            'email' => 'visitor@example.com',
            'message' => str_repeat('a', 5001),
        ])->assertUnprocessable()->assertJsonValidationErrors(['message']);

        $this->postJson('/api/v1/contact', [
            'email' => str_repeat('a', 250).'@example.com',
            'message' => 'Hello Francis, a role question.',
        ])->assertUnprocessable()->assertJsonValidationErrors(['email']);
    }

    public function test_contact_endpoint_is_rate_limited(): void
    {
        $payload = ['email' => 'visitor@example.com', 'message' => 'Hello Francis, a role question.'];

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/v1/contact', $payload)->assertCreated();
        }

        $this->postJson('/api/v1/contact', $payload)->assertStatus(429);
        $this->assertDatabaseCount('contact_messages', 5);
    }

    public function test_api_errors_do_not_leak_stack_traces(): void
    {
        config(['app.debug' => false]);

        $response = $this->getJson('/api/v1/unknown')->assertNotFound();
        $this->assertArrayNotHasKey('trace', $response->json());
        $this->assertArrayNotHasKey('file', $response->json());
    }
}
