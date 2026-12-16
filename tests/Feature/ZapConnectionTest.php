<?php

use Illuminate\Support\Facades\Http;

test('the ZAP version check reports a working connection', function () {
    Http::fake([
        '*core/view/version*' => Http::response(['version' => '2.15.0']),
    ]);

    $this->getJson('/api/version')
        ->assertOk()
        ->assertJsonPath('success', true)
        ->assertJsonPath('data.version', '2.15.0');
});

test('the ZAP version check reports a failed connection', function () {
    Http::fake([
        '*core/view/version*' => Http::response('', 503),
    ]);

    $this->getJson('/api/version')
        ->assertStatus(502)
        ->assertJsonPath('success', false);
});
