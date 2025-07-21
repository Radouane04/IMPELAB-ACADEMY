<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;
use App\Models\Formation;
use App\Models\Stage;
use App\Models\OffreEmploi;
use App\Models\InscriptionFormation;
use App\Models\CandidatureStage;
use App\Models\CandidatureEmploi;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'formations' => Formation::count(),
            'stages' => Stage::count(),
            'emplois' => OffreEmploi::count(),
            'inscriptions' => InscriptionFormation::count(),
            'candidaturesStages' => CandidatureStage::count(),
            'candidaturesEmplois' => CandidatureEmploi::count(),
        ]);
    }

    // Formations CRUD
    public function formations() { return Formation::all(); }
    public function storeFormation(Request $request)
    {
        $validated = $request->validate([
            'intitule' => 'required|string',
            'objectifs' => 'nullable|string',
            'contenu' => 'nullable|string',
            'duree' => 'nullable|string',
            'prerequis' => 'nullable|string',
            'format' => 'nullable|string',
            'publicCible' => 'nullable|string',
            'prix' => 'nullable|numeric',
            'dateDebut' => 'nullable|date',
            'dateFin' => 'nullable|date',
            'placesDisponibles' => 'nullable|integer',
        ]);
        return Formation::create($validated);
    }
    public function updateFormation(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);
        $formation->update($request->all());
        return response()->json($formation);
    }
    public function deleteFormation($id)
    {
        Formation::findOrFail($id)->delete();
        return response()->json(['message' => 'Formation supprimée']);
    }

    // Stages CRUD
    public function stages() { return Stage::all(); }
    public function storeStage(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string',
            'description' => 'required|string',
            'dateDebut' => 'nullable|date',
            'duree' => 'nullable|string',
            'lieu' => 'nullable|string',
            'dateLimite' => 'nullable|date',
        ]);
        return Stage::create($validated);
    }
    public function updateStage(Request $request, $id)
    {
        $stage = Stage::findOrFail($id);
        $stage->update($request->all());
        return response()->json($stage);
    }
    public function deleteStage($id)
    {
        Stage::findOrFail($id)->delete();
        return response()->json(['message' => 'Stage supprimé']);
    }

    // Emplois CRUD
    public function emplois() { return OffreEmploi::all(); }
    public function storeEmploi(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string',
            'description' => 'required|string',
            'typeContrat' => 'nullable|string',
            'salaire' => 'nullable|numeric',
            'lieu' => 'nullable|string',
            'dateLimite' => 'nullable|date',
        ]);
        return OffreEmploi::create($validated);
    }
    public function updateEmploi(Request $request, $id)
    {
        $emploi = OffreEmploi::findOrFail($id);
        $emploi->update($request->all());
        return response()->json($emploi);
    }
    public function deleteEmploi($id)
    {
        OffreEmploi::findOrFail($id)->delete();
        return response()->json(['message' => 'Offre d\'emploi supprimée']);
    }

    // Inscriptions formations

            // Afficher toutes les inscriptions avec leur formation
            public function inscriptions()
            {
                return InscriptionFormation::with('formation')->get();
            }

            // Ajouter une nouvelle inscription à une formation (id = id de la formation)
            public function ajouterInscription(Request $request, $id)
            {
                $validated = $request->validate([
                    'nom'             => 'required|string',
                    'prenom'          => 'required|string',
                    'email'           => 'required|email',
                    'telephone'       => 'nullable|string',
                    'dateInscription' => 'required|date',
                    'statut'          => 'nullable|string',
                    'commentaire'     => 'nullable|string',
                    'otpCode'         => 'nullable|string',
                    'otpValide'       => 'boolean',
                ]);

                $validated['formation_id'] = $id;

                $inscription = InscriptionFormation::create($validated);

                return response()->json([
                    'message'     => 'Inscription créée avec succès',
                    'inscription' => $inscription,
                ], 201);
            }

            // Mettre à jour une inscription existante (id = id de l’inscription)
            public function updateInscription(Request $request, $id)
            {
                $validated = $request->validate([
                    'nom'             => 'sometimes|required|string',
                    'prenom'          => 'sometimes|required|string',
                    'email'           => 'sometimes|required|email',
                    'telephone'       => 'nullable|string',
                    'dateInscription' => 'sometimes|required|date',
                    'statut'          => 'nullable|string',
                    'commentaire'     => 'nullable|string',
                    'otpCode'         => 'nullable|string',
                    'otpValide'       => 'boolean',
                    'formation_id'    => 'sometimes|exists:formations,id',
                ]);

                $inscription = InscriptionFormation::findOrFail($id);
                $inscription->update($validated);

                return response()->json([
                    'message'     => 'Inscription mise à jour',
                    'inscription' => $inscription,
                ]);
            }

            // Supprimer une inscription (id = id de l’inscription)
            public function deleteInscription($id)
            {
                InscriptionFormation::findOrFail($id)->delete();

                return response()->json(['message' => 'Inscription supprimée']);
            }

    // Candidatures stages
    
      //  Lire toutes les candidatures
            public function candidaturesStages()
            {
                return CandidatureStage::all();
            }

            //  Supprimer une candidature
            public function deleteCandidatureStage($id)
            {
                $candidature = CandidatureStage::findOrFail($id);

                // Supprimer les fichiers associés
                Storage::delete([$candidature->cv, $candidature->lettreMotivation]);

                $candidature->delete();

                return response()->json(['message' => 'Candidature de stage supprimée']);
            }

            //  Ajouter une nouvelle candidature
            public function storeCandidatureStage(Request $request)
            {
                $validated = $request->validate([
                    'nom' => 'required|string',
                    'prenom' => 'required|string',
                    'email' => 'required|email',
                    'telephone' => 'nullable|string',
                    'dateCandidature' => 'required|date',
                    'cv' => 'required|file|mimes:pdf,doc,docx',
                    'lettreMotivation' => 'nullable|file|mimes:pdf,doc,docx',
                    'type' => 'nullable|string',
                    'stage_id' => 'sometimes|exists:stages,id',

                ]);

             

                $validated['cv'] = $request->file('cv')->store('cv', 'public');

                    if ($request->hasFile('lettreMotivation')) {
                        $validated['lettreMotivation'] = $request->file('lettreMotivation')
                                                            ->store('lettres', 'public');
                    }

                $candidature = CandidatureStage::create($validated);

                return response()->json([
                    'message' => 'Candidature ajoutée avec succès',
                    'data' => $candidature
                ], 201);
            }

            //  Modifier une candidature existante
            public function updateCandidatureStage(Request $request, $id)
            {
                $candidature = CandidatureStage::findOrFail($id);

                $validated = $request->validate([
                    'nom' => 'sometimes|required|string',
                    'prenom' => 'sometimes|required|string',
                    'email' => 'sometimes|required|email',
                    'telephone' => 'sometimes|nullable|string',
                    'dateCandidature' => 'sometimes|required|date',
                    'cv' => 'sometimes|file|mimes:pdf,doc,docx',
                    'lettreMotivation' => 'sometimes|file|mimes:pdf,doc,docx',
                    'type' => 'sometimes|nullable|string',
                    'stage_id' => 'sometimes|exists:stages,id',
                ]);

                if ($request->hasFile('cv')) {
                    Storage::delete($candidature->cv);
                    $validated['cv'] = $request->file('cv')->store('cv');
                }

                if ($request->hasFile('lettreMotivation')) {
                    Storage::delete($candidature->lettreMotivation);
                    $validated['lettreMotivation'] = $request->file('lettreMotivation')->store('lettres');
                }

                $candidature->update($validated);

                return response()->json([
                    'message' => 'Candidature mise à jour avec succès',
                    'data' => $candidature
                ]);
            }


    // Candidatures emplois

  
//    Ajouter une nouvelle candidature à une offre d’emploi.
   
    public function storeCandidatureEmplois(Request $request)
    {
        $validated = $request->validate([
            'nom'               => 'required|string',
            'prenom'            => 'required|string',
            'email'             => 'required|email',
            'telephone'         => 'nullable|string',
            'dateCandidature'   => 'required|date',
            'cv'                => 'required|file|mimes:pdf,doc,docx|max:4096',
            'lettreMotivation'  => 'nullable|file|mimes:pdf,doc,docx|max:4096',
            'offreEmploi_id'    => 'required|exists:offre_emplois,id'
        ]); 
        

        // Stockage des fichiers sur le disque « public » (storage/app/public)
         $validated['cv'] = $request->file('cv')->store('cv', 'public');

    if ($request->hasFile('lettreMotivation')) {
        $validated['lettreMotivation'] = $request->file('lettreMotivation')
                                               ->store('lettres', 'public');
    }

        // Création de la candidature
        $candidature = CandidatureEmploi::create($validated);

        return response()->json([
            'message'     => 'Candidature ajoutée avec succès',
            'candidature' => $candidature,
        ], 201);
    }

    //  Modifier une candidature existante.
     
    public function updateCandidatureEmplois(Request $request, $id)
    {
        $candidature = CandidatureEmploi::findOrFail($id);

        $validated = $request->validate([
            'nom'               => 'sometimes|required|string',
            'prenom'            => 'sometimes|required|string',
            'email'             => 'sometimes|required|email',
            'telephone'         => 'nullable|string',
            'dateCandidature'   => 'sometimes|required|date',
            'cv'                => 'nullable|file|mimes:pdf,doc,docx|max:4096',
            'lettreMotivation'  => 'nullable|file|mimes:pdf,doc,docx|max:4096',
            'offreEmploi_id'    => 'sometimes|required|exists:offre_emplois,id',
            
        ]);

        // Gestion du remplacement des fichiers
        if ($request->hasFile('cv')) {
            // Supprimer l’ancien fichier si présent
            if ($candidature->cv && Storage::disk('public')->exists($candidature->cv)) {
                Storage::disk('public')->delete($candidature->cv);
            }
            $validated['cv'] = $request->file('cv')->store('cv', 'public');
        }

        if ($request->hasFile('lettreMotivation')) {
            if ($candidature->lettreMotivation && Storage::disk('public')->exists($candidature->lettreMotivation)) {
                Storage::disk('public')->delete($candidature->lettreMotivation);
            }
            $validated['lettreMotivation'] = $request->file('lettreMotivation')->store('lettres', 'public');
        }

        // Mise à jour
        $candidature->update($validated);

        return response()->json([
            'message'     => 'Candidature mise à jour avec succès',
            'candidature' => $candidature,
        ]);
    }

    /**
     * Supprimer une candidature.
     * DELETE /api/candidatures-emplois/{id}
     */
    public function deleteCandidatureEmploi($id)
    {
        $candidature = CandidatureEmploi::findOrFail($id);

        // Nettoyage : on supprime aussi les fichiers stockés
        foreach (['cv', 'lettreMotivation'] as $fileField) {
            if ($candidature->$fileField && Storage::disk('public')->exists($candidature->$fileField)) {
                Storage::disk('public')->delete($candidature->$fileField);
            }
        }

        $candidature->delete();

        return response()->json(['message' => 'Candidature d\'emploi supprimée']);
    }

    /**
     * Lister toutes les candidatures.
     * GET /api/candidatures-emplois
     */
    public function candidaturesEmplois()
    {
        return CandidatureEmploi::all();
    }
}

