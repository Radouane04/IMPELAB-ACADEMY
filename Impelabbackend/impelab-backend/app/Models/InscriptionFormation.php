<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InscriptionFormation extends Model
{
    protected $table = 'inscription_formations';
    protected $primaryKey = 'id';
    protected $fillable = [
        'formation_id', 'nom', 'prenom', 'email', 'telephone', 
        'dateInscription', 'statut', 'commentaire', 'otpCode', 'otpValide'
    ];

    public function formation()
    {
        return $this->belongsTo(Formation::class, 'formation_id');
    }
}
