<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Models\CandidatureEmploi;
class OffreEmploi extends Model
{
    protected $table = 'offre_emplois';
    protected $primaryKey = 'id';
    protected $fillable = ['titre', 'description', 'typeContrat', 'salaire', 'lieu', 'dateLimite', 'missions', 'profil_recherche'];

    public function candidatures()
    {
        return $this->hasMany(CandidatureEmploi::class, 'offreEmploi_id');
    }
}










