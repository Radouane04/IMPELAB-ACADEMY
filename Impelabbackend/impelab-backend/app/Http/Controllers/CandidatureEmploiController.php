<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\CandidatureEmploi;

class CandidatureEmploiController extends Controller
{
    public function index()
    {
        return CandidatureEmploi::all();
    }

    public function store(Request $request , $id)
{
    $validated = $request->validate([
        'nom' => 'required|string',
        'prenom' => 'required|string',
        'email' => 'required|email',
        'telephone' => 'nullable|string',
        'dateCandidature' => 'required|date',
        'cv' => 'required|file|mimes:pdf,doc,docx',
        'lettreMotivation' => 'nullable|file|mimes:pdf,doc,docx',
    ]);

     $validated['offreEmploi_id'] = $id;

    // Stockage des fichiers
       $validated['cv'] = $request->file('cv')->store('cv', 'public');

    if ($request->hasFile('lettreMotivation')) {
        $validated['lettreMotivation'] = $request->file('lettreMotivation')
                                               ->store('lettres', 'public');
    }
    return CandidatureEmploi::create($validated);
}

    public function destroy($id)
    {
        CandidatureEmploi::findOrFail($id)->delete();
        return response()->json(['message' => 'Candidature d\'emploi supprimée']);
    }
}

