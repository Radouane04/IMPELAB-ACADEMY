<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\InscriptionFormation;
class Formation extends Model
{
    protected $table = 'formations';
    protected $primaryKey = 'id';
    protected $fillable = [
        'intitule', 'objectifs', 'contenu', 'duree', 'prerequis', 'format', 
        'publicCible', 'prix', 'dateDebut', 'dateFin', 'placesDisponibles','formateur',
        'presentation_formateur'
    ];

    public function inscriptions()
    {
        return $this->hasMany(InscriptionFormation::class, 'formation_id');
    }
}

