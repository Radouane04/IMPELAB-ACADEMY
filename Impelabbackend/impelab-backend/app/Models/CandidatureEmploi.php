<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\OffreEmploi;
class CandidatureEmploi extends Model
{
    protected $table = 'candidature_emplois';
    protected $primaryKey = 'id';
    protected $fillable = [
        'nom', 'prenom', 'email', 'telephone', 'offreEmploi_id', 
        'dateCandidature', 'cv', 'lettreMotivation'
    ];

    public function offreEmploi()
    {
        return $this->belongsTo(OffreEmploi::class, 'offreEmploi_id');
    }
}