<?php

namespace Tests\Feature;

use Tests\TestCase;

class SpaRouteTest extends TestCase
{
    public function test_home_page_serves_the_react_shell(): void
    {
        $this->get('/')->assertOk()->assertSee('id="app"', false);
    }

    public function test_unknown_front_end_path_serves_the_react_shell(): void
    {
        $this->get('/some/client/route')->assertOk()->assertSee('id="app"', false);
    }

    public function test_catch_all_does_not_swallow_api_routes(): void
    {
        $this->get('/api/v1/unknown')->assertNotFound()->assertHeader('content-type', 'application/json');
    }
}
