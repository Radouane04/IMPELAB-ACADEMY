<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Formation;

class FormationController extends Controller
{
    public function index()
    {
        return Formation::all();
    }

    public function show($id)
    {
        return Formation::findOrFail($id);
    }

    public function store(Request $request)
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
        'formateur' => 'nullable|string',
        'presentation_formateur' => 'nullable|string',
        
        ]);
        return Formation::create($validated);
    }

    public function update(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);
        $formation->update($request->all());
        return response()->json($formation);
    }

    public function destroy($id)
    {
        Formation::findOrFail($id)->delete();
        return response()->json(['message' => 'Formation supprimée']);
    }
}

