<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class Stage extends Model
{
    protected $table = 'stages';
    protected $primaryKey = 'id';
    protected $fillable = ['titre', 'description', 'dateDebut', 'duree', 'lieu', 'dateLimite','missions','profil_recherche', 'typeStage'];

    public function candidatures()
    {
        return $this->hasMany(CandidatureStage::class, 'stage_id');
    }
}
