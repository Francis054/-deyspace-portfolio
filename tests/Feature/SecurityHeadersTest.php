<?php

namespace Tests\Feature;

use App\Http\Middleware\SecurityHeaders;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class SecurityHeadersTest extends TestCase
{
    use RefreshDatabase;

    public function test_spa_shell_sends_security_headers(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('Cross-Origin-Opener-Policy', 'same-origin')
            ->assertHeader('Content-Security-Policy', SecurityHeaders::CSP);
    }

    public function test_csp_blocks_framing_inline_script_and_plugins(): void
    {
        $this->assertStringContainsString("frame-ancestors 'none'", SecurityHeaders::CSP);
        $this->assertStringContainsString("script-src 'self';", SecurityHeaders::CSP);
        $this->assertStringContainsString("object-src 'none'", SecurityHeaders::CSP);
        $this->assertStringNotContainsString('unsafe-inline', SecurityHeaders::CSP);
        $this->assertStringNotContainsString('unsafe-eval', SecurityHeaders::CSP);
    }

    public function test_api_and_error_responses_send_security_headers(): void
    {
        $this->getJson('/api/v1/services')
            ->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY');

        $this->getJson('/api/v1/unknown')
            ->assertNotFound()
            ->assertHeader('X-Content-Type-Options', 'nosniff');
    }

    public function test_hsts_is_not_sent_over_plain_http(): void
    {
        $this->get('/')->assertHeaderMissing('Strict-Transport-Security');
    }

    public function test_hsts_is_sent_over_https_in_production(): void
    {
        $this->app['env'] = 'production';

        $this->get('https://localhost/')
            ->assertHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    public function test_cors_does_not_allow_other_origins(): void
    {
        $response = $this->withHeader('Origin', 'https://evil.example')
            ->getJson('/api/v1/services')
            ->assertOk();

        // With one allowed origin the header is either missing or names only that origin.
        $allowed = $response->headers->get('Access-Control-Allow-Origin');
        $this->assertNotSame('*', $allowed);
        $this->assertNotSame('https://evil.example', $allowed);
    }

    public function test_cors_allows_the_app_origin(): void
    {
        $origin = rtrim((string) config('app.url'), '/');

        $this->withHeader('Origin', $origin)
            ->getJson('/api/v1/services')
            ->assertOk()
            ->assertHeader('Access-Control-Allow-Origin', $origin);
    }

    public function test_unused_local_storage_routes_are_not_registered(): void
    {
        $this->assertFalse(Route::has('storage.local'));
        $this->assertFalse(Route::has('storage.local.upload'));
    }

    public function test_debug_is_off_by_default_in_config(): void
    {
        // config/app.php falls back to false when APP_DEBUG is not set.
        $this->assertStringContainsString("(bool) env('APP_DEBUG', false)", file_get_contents(config_path('app.php')));
    }
}
