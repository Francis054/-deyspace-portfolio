<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

/**
 * Adds browser security headers to every web and API response
 * (OWASP Secure Coding Practices: system configuration, communication security).
 */
class SecurityHeaders
{
    /**
     * Content Security Policy for the built React app. Fonts come from Google Fonts
     * (see resources/views/main.blade.php); the CSS uses a data: SVG for the noise texture.
     */
    public const CSP = "default-src 'self'; "
        ."script-src 'self'; "
        ."style-src 'self' https://fonts.googleapis.com; "
        ."font-src 'self' https://fonts.gstatic.com; "
        ."img-src 'self' data:; "
        ."connect-src 'self'; "
        ."object-src 'none'; "
        ."base-uri 'self'; "
        ."form-action 'self'; "
        ."frame-ancestors 'none'";

    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $headers = $response->headers;
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('X-Frame-Options', 'DENY');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
        $headers->set('Cross-Origin-Opener-Policy', 'same-origin');

        // The Vite dev server (npm run dev) injects inline scripts and a websocket,
        // so the CSP is only sent for the built assets.
        if (! Vite::isRunningHot()) {
            $headers->set('Content-Security-Policy', self::CSP);
        }

        // HSTS only over HTTPS in production, so local http://127.0.0.1:8000 keeps working.
        if ($request->isSecure() && app()->isProduction()) {
            $headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        // Do not advertise the PHP version (expose_php).
        if (! headers_sent()) {
            header_remove('X-Powered-By');
        }

        return $response;
    }
}
