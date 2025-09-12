<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\InscriptionFormation;
use App\Notifications\NouvelleInscriptionFormation;
use Illuminate\Support\Facades\Notification;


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
    ]);

    // Ajout de l'ID de la formation
    $validated['formation_id'] = $id;

    // Création de l'inscription
    $inscription = InscriptionFormation::create($validated);

    // 🔁 Charge la relation formation pour l'utiliser dans le mail
    $inscription->load('formation');

    // 🔔 Envoie d'un email à l'admin
    $adminEmail = config('mail.admin_email'); 
    Notification::route('mail', $adminEmail)->notify(new NouvelleInscriptionFormation($inscription));

    return $inscription;
}

    public function destroy($id)
    {
        InscriptionFormation::findOrFail($id)->delete();
        return response()->json(['message' => 'Inscription supprimée']);
    }
}
