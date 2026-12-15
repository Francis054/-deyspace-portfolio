<?php

// Cross-origin requests to the API are only allowed from the site's own origin.
// Same-origin requests from the React app do not need CORS at all.
// Set CORS_ALLOWED_ORIGINS (comma-separated) to allow more origins; it defaults to APP_URL.

$origins = array_values(array_filter(array_map(
    fn (string $origin) => rtrim(trim($origin), '/'),
    explode(',', (string) env('CORS_ALLOWED_ORIGINS', env('APP_URL', '')))
)));

return [

    'paths' => ['api/*'],

    'allowed_methods' => ['GET', 'POST', 'OPTIONS'],

    'allowed_origins' => $origins,

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['Accept', 'Content-Type', 'X-Requested-With'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];
