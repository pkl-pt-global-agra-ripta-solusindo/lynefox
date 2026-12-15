<?php

return [

    /*
    |--------------------------------------------------------------------------
    | ZAP Alert Reference Severity Overrides
    |--------------------------------------------------------------------------
    |
    | Map a ZAP "alertRef" (for example "10038-1") to a stored severity.
    | Allowed values: medium, high, critical. Any alertRef that is not listed
    | here keeps ZAP's own risk level (High / Medium / Low).
    |
    | After editing this file on a deployed server, run:
    |   php artisan config:clear   (or php artisan config:cache)
    |
    */

    'alert_ref_severity' => [
        '10038-1' => 'high',
        '90003' => 'critical'
    ],

];
