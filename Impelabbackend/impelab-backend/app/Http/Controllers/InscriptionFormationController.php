<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\InscriptionFormation;

class InscriptionFormationController extends Controller
{
    public function index()
    {
        return InscriptionFormation::with('formation')->get();
    }

   public function store(Request $request, $id)
{
    $validated = $request->validate([
        'nom' => 'required|string',
        'prenom' => 'required|string',
        'email' => 'required|email',
        'telephone' => 'nullable|string',
        'dateInscription' => 'required|date',
        'statut' => 'nullable|string',
        'commentaire' => 'nullable|string',
        'otpCode' => 'nullable|string',
        'otpValide' => 'boolean',
    ]);

    $validated['formation_id'] = $id;

    return InscriptionFormation::create($validated);
}

    public function destroy($id)
    {
        InscriptionFormation::findOrFail($id)->delete();
        return response()->json(['message' => 'Inscription supprimée']);
    }
}
