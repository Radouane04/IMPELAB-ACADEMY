<?php

return [

    'defaults' => [
        'guard' => 'admin', // tu utilises un seul guard : admin
        'passwords' => 'administrateurs',
    ],

    'guards' => [
        'web' => [ // Obligatoire même si tu ne l'utilises pas
            'driver' => 'session',
            'provider' => 'users',
        ],

        'admin' => [
            'driver' => 'session', // ou 'token' si tu utilises des tokens manuels
            'provider' => 'administrateurs',
        ],
    ],

    'providers' => [
        'users' => [
            'driver' => 'eloquent',
            'model' => App\Models\User::class,
        ],

        'administrateurs' => [
            'driver' => 'eloquent',
            'model' => App\Models\Administrateur::class,
        ],
    ],

    'passwords' => [
        'users' => [
            'provider' => 'users',
            'table' => 'password_reset_tokens',
            'expire' => 60,
            'throttle' => 60,
        ],
    ],

    'password_timeout' => 10800,

];
