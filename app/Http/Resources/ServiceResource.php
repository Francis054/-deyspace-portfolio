<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServiceResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'number' => $this->number,
            'chip' => $this->chip,
            'title' => $this->title,
            'description' => $this->description,
            'meta' => $this->meta,
            'variant' => $this->variant,
            'rain' => $this->rain,
        ];
    }
}
