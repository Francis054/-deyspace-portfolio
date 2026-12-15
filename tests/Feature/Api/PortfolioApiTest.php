<?php

namespace Tests\Feature\Api;

use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PortfolioSeeder::class);
    }

    /**
     * @return array<string, mixed>
     */
    private function seedData(): array
    {
        return json_decode(file_get_contents(database_path('seeders/data/showcase_sets.json')), true);
    }

    public function test_projects_returns_the_work_showcase_unchanged(): void
    {
        $work = $this->seedData()['work'];

        $this->getJson('/api/v1/projects')
            ->assertOk()
            ->assertJsonCount(6, 'data.items')
            ->assertJsonPath('data.style', 'case')
            ->assertJsonPath('data.top', $work['top'])
            ->assertJsonPath('data.capsLabel', $work['capsLabel'])
            ->assertJsonPath('data.items.0.title', $work['items'][0]['title']);

        $this->assertEquals($work['items'], $this->getJson('/api/v1/projects')->json('data.items'));
    }

    public function test_certifications_returns_the_seeded_certifications(): void
    {
        $certs = $this->seedData()['certs'];

        $response = $this->getJson('/api/v1/certifications')->assertOk();

        $this->assertSame($certs['style'], $response->json('data.style'));
        $this->assertEquals($certs['items'], $response->json('data.items'));
    }

    public function test_labs_returns_the_existing_lab_cards_unchanged(): void
    {
        $labs = $this->seedData()['labs'];

        $response = $this->getJson('/api/v1/labs')->assertOk();

        $this->assertSame('Lab notebook', $response->json('data.top'));
        $this->assertEquals($labs['items'], $response->json('data.items'));
    }

    public function test_services_returns_the_four_service_cards_in_order(): void
    {
        $services = json_decode(file_get_contents(database_path('seeders/data/services.json')), true);

        $response = $this->getJson('/api/v1/services')
            ->assertOk()
            ->assertJsonCount(4, 'data')
            ->assertJsonStructure(['data' => [['number', 'chip', 'title', 'description', 'meta', 'variant', 'rain']]]);

        $this->assertSame(array_column($services, 'title'), array_column($response->json('data'), 'title'));
    }

    public function test_read_endpoints_reject_writes(): void
    {
        $this->postJson('/api/v1/projects', [])->assertStatus(405);
        $this->deleteJson('/api/v1/labs')->assertStatus(405);
    }

    public function test_unknown_api_route_returns_json_404(): void
    {
        $this->getJson('/api/v1/unknown')->assertNotFound();
    }
}
