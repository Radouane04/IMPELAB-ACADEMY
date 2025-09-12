<?php


namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\OffreEmploi;

class OffreEmploiController extends Controller
{
    public function index()
    {
        return OffreEmploi::all();
    }

    public function show($id)
    {
        return OffreEmploi::findOrFail($id);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([

            'titre' => 'required|string',
            'description' => 'required|string',
            'missions' => 'nullable|string', 
            'profil_recherche' => 'nullable|string', 
            'typeContrat' => 'nullable|string',
            'salaire' => 'nullable|numeric',
            'lieu' => 'nullable|string',
            'dateLimite' => 'nullable|date',

        ]);
        return OffreEmploi::create($validated);
    }

    public function update(Request $request, $id)
    {
        $emploi = OffreEmploi::findOrFail($id);
        $emploi->update($request->all());
        return response()->json($emploi);
    }

    public function destroy($id)
    {
        OffreEmploi::findOrFail($id)->delete();
        return response()->json(['message' => 'Offre d\'emploi supprimée']);
    }
}
