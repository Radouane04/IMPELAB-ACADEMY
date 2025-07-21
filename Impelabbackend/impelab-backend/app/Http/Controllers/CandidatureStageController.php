<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CandidatureStage;

class CandidatureStageController extends Controller
{
    public function index()
    {
        return CandidatureStage::all();
    }

    public function store(Request $request, $id)
    {
        $validated = $request->validate([
            'nom' => 'required|string',
            'prenom' => 'required|string',
            'email' => 'required|email',
            'telephone' => 'nullable|string',
            'dateCandidature' => 'required|date',
            'cv' => 'required|file|mimes:pdf,doc,docx',
            'lettreMotivation' => 'nullable|file|mimes:pdf,doc,docx',
            'type' => 'nullable|string'
        ]);
    $validated['stage_id'] = $id; // injecte l'id de l'URL ici

         $validated['cv'] = $request->file('cv')->store('cv', 'public');

    if ($request->hasFile('lettreMotivation')) {
        $validated['lettreMotivation'] = $request->file('lettreMotivation')
                                               ->store('lettres', 'public');
    }

        return CandidatureStage::create($validated);
    }

    public function destroy($id)
    {
        CandidatureStage::findOrFail($id)->delete();
        return response()->json(['message' => 'Candidature de stage supprimée']);
    }
}
