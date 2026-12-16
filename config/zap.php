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
    '10048-1' => 'critical',
    '10048-2' => 'critical',
    '20018' => 'critical',
    '40043-1' => 'critical',
    '40043-2' => 'critical',
    '40045' => 'critical',
    '40047' => 'critical',
    '40048' => 'critical',
    '90020' => 'critical',
    '90037' => 'critical',
    '200001' => 'critical',

    '40018' => 'critical',
    '40019' => 'critical',
    '40020' => 'critical',
    '40021' => 'critical',
    '40022' => 'critical',
    '40024-1' => 'critical',
    '40024-2' => 'critical',
    '40027' => 'critical',
    '40033' => 'critical',
    '90018' => 'critical',
    '90039' => 'critical',
    '200000-1' => 'critical',
    '200000-2' => 'critical',
    '200000-3' => 'critical',
    '200000-4' => 'critical',

    '90019-1' => 'critical',
    '90019-2' => 'critical',
    '90025' => 'critical',
    '90035' => 'critical',
    '90036' => 'critical',
    '210001-1' => 'critical',
    '210001-2' => 'critical',
    '210001-3' => 'critical',

    '7' => 'critical',
    '40046' => 'critical',
    '90034' => 'critical',

    '41' => 'critical',
    '43' => 'critical',
    '10045-1' => 'critical',
    '10045-2' => 'critical',
    '20017' => 'critical',
    '100029' => 'critical',
    '100043-2' => 'critical',
    '10097-1' => 'critical',
    '10097-2' => 'critical',
    '10097-3' => 'critical',
    '10097-4' => 'critical',
    '10097-5' => 'critical',
    '10097-6' => 'critical',
    '10097-7' => 'critical',
    '10097-8' => 'critical',
],

];
