<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Stage;
class CandidatureStage extends Model
{
    protected $table = 'candidature_stages';
    protected $primaryKey = 'id';
    protected $fillable = [
        'stage_id', 'nom', 'prenom', 'email', 'telephone', 
        'dateCandidature', 'cv', 'lettreMotivation', 'type'
    ];

    public function stage()
    {
        return $this->belongsTo(Stage::class, 'stage_id');
    }
}
