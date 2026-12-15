<?php

namespace App\Http\Resources;

use App\Models\ShowcaseSet;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Collection;

/**
 * Returns a whole showcase set ({style, top, capsLabel, items}) so the React
 * Showcase component receives the same shape as the static data module.
 *
 * @property-read Collection $resource
 */
class CertificationResource extends JsonResource
{
    public const SET_KEY = 'certs';

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $set = ShowcaseSet::where('key', self::SET_KEY)->first();

        return [
            'style' => $set?->style,
            'top' => $set?->top,
            'capsLabel' => $set?->caps_label,
            'items' => $this->resource
                ->map(fn ($row) => $row->payload)
                ->values()
                ->all(),
        ];
    }
}
