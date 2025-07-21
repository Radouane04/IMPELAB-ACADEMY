<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\{
    AdminAuthController,
    FormationController,
    StageController,
    OffreEmploiController,
    InscriptionFormationController,
    CandidatureStageController,
    CandidatureEmploiController,
    AdminController
};

// ✅ Authentification admin (publique)
Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login']);
});

// ✅ Routes ADMIN protégées par Sanctum
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/me', [AdminAuthController::class, 'me']);
    Route::post('/logout', [AdminAuthController::class, 'logout']);

    Route::get('/dashboard', [AdminController::class, 'dashboard']);

    // Gestion des formations
    Route::get('/formations', [AdminController::class, 'formations']);
    Route::post('/formations', [AdminController::class, 'storeFormation']);
    Route::put('/formations/{id}', [AdminController::class, 'updateFormation']);
    Route::delete('/formations/{id}', [AdminController::class, 'deleteFormation']);

    // Gestion des stages
    Route::get('/stages', [AdminController::class, 'stages']);
    Route::post('/stages', [AdminController::class, 'storeStage']);
    Route::put('/stages/{id}', [AdminController::class, 'updateStage']);
    Route::delete('/stages/{id}', [AdminController::class, 'deleteStage']);

    // Gestion des emplois
    Route::get('/emplois', [AdminController::class, 'emplois']);
    Route::post('/emplois', [AdminController::class, 'storeEmploi']);
    Route::put('/emplois/{id}', [AdminController::class, 'updateEmploi']);
    Route::delete('/emplois/{id}', [AdminController::class, 'deleteEmploi']);

    // Inscriptions
    Route::get('/inscriptions', [AdminController::class, 'inscriptions']); 
    Route::post('/inscriptions/{id}/', [AdminController::class, 'ajouterInscription']);
    Route::put('/inscriptions/{id}',  [AdminController::class, 'updateInscription']);
    Route::delete('/inscriptions/{id}', [AdminController::class, 'deleteInscription']);

   
// Candidatures Stage
    Route::get('/candidatures-stages', [AdminController::class, 'candidaturesStages']);
    Route::post('/candidatures-stages', [AdminController::class, 'storeCandidatureStage']);
    Route::put('/candidatures-stages/{id}', [AdminController::class, 'updateCandidatureStage']);
    Route::delete('/candidatures-stages/{id}', [AdminController::class, 'deleteCandidatureStage']);

// Candidatures  Emploi
    Route::get('/candidatures-emplois', [AdminController::class, 'candidaturesEmplois']);
    Route::post('/candidatures-emplois', [AdminController::class, 'storeCandidatureEmplois']);
    Route::put('/candidatures-emplois/{id}', [AdminController::class, 'updateCandidatureEmplois']);
    Route::delete('/candidatures-emplois/{id}', [AdminController::class, 'deleteCandidatureEmploi']);
});

// Routes PUBLIQUES (consultation + inscription sans auth)
Route::prefix('formations')->group(function () {
    Route::get('/', [FormationController::class, 'index']);
    Route::get('/{id}', [FormationController::class, 'show']);
    Route::post('/{id}/inscription', [InscriptionFormationController::class, 'store']);
});

Route::prefix('stages')->group(function () {
    Route::get('/', [StageController::class, 'index']);
    Route::get('/{id}', [StageController::class, 'show']);
    Route::post('/{id}/candidature', [CandidatureStageController::class, 'store']);
});

Route::prefix('emplois')->group(function () {
    Route::get('/', [OffreEmploiController::class, 'index']);
    Route::get('/{id}', [OffreEmploiController::class, 'show']);
    Route::post('/{id}/candidature', [CandidatureEmploiController::class, 'store']);
});
