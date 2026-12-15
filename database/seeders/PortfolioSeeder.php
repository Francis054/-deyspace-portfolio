<?php

namespace Database\Seeders;

use App\Models\Certification;
use App\Models\Lab;
use App\Models\Project;
use App\Models\Service;
use App\Models\ShowcaseSet;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Seeder;

/**
 * Seeds the portfolio content with exactly what the static site showed.
 * Source files: database/seeders/data/showcase_sets.json (from js/showcase-data.js)
 * and database/seeders/data/services.json (from the Services section of index.html).
 * Do not add entries that are not in the site, especially Hack The Box content.
 */
class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $sets = json_decode(file_get_contents(database_path('seeders/data/showcase_sets.json')), true, 512, JSON_THROW_ON_ERROR);

        foreach ($sets as $key => $set) {
            ShowcaseSet::updateOrCreate(
                ['key' => $key],
                [
                    'style' => $set['style'],
                    'top' => $set['top'],
                    'caps_label' => $set['capsLabel'],
                    // The cybersecurity set has no table of its own; keep its items here.
                    'items' => $key === 'cyber' ? $set['items'] : null,
                ],
            );
        }

        $this->seedItems(Project::class, $sets['work']['items']);
        $this->seedItems(Certification::class, $sets['certs']['items']);
        $this->seedItems(Lab::class, $sets['labs']['items']);

        $services = json_decode(file_get_contents(database_path('seeders/data/services.json')), true, 512, JSON_THROW_ON_ERROR);
        Service::query()->delete();
        foreach ($services as $i => $service) {
            Service::create(['position' => $i + 1] + $service);
        }
    }

    /**
     * @param  class-string<Model>  $model
     * @param  array<int, array<string, mixed>>  $items
     */
    private function seedItems(string $model, array $items): void
    {
        $model::query()->delete();
        foreach ($items as $i => $item) {
            $model::create([
                'position' => $i + 1,
                'payload' => $item,
            ]);
        }
    }
}
