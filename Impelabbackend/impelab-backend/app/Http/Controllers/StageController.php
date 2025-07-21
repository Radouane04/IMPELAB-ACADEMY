<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Stage;

class StageController extends Controller
{
    public function index()
    {
        return Stage::all();
    }

    public function show($id)
    {
        return Stage::findOrFail($id);
    }

    public function store(Request $request)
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

    public function update(Request $request, $id)
    {
        $stage = Stage::findOrFail($id);
        $stage->update($request->all());
        return response()->json($stage);
    }

    public function destroy($id)
    {
        Stage::findOrFail($id)->delete();
        return response()->json(['message' => 'Stage supprimé']);
    }
}
