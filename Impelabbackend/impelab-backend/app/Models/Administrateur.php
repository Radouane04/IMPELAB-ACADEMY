<?php
namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Administrateur extends Authenticatable
{
      use HasApiTokens, Notifiable;

    protected $table = 'administrateurs';

    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'motDePasse',
    ];

    protected $hidden = [
        'motDePasse',
    ];

    public function getAuthPassword()
    {
        return $this->motDePasse;
    }
}
