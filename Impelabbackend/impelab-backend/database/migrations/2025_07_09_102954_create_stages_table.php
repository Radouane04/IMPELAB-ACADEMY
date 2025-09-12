<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('stages', function (Blueprint $table) {
        $table->id();
        $table->string('titre');
        $table->text('description')->nullable();
        $table->date('dateDebut')->nullable(); // déjà présent
        $table->string('typeStage')->nullable(); // ajouté
        $table->text('missions')->nullable(); // ajouté
        $table->text('profil_recherche')->nullable(); // ajouté
        $table->string('duree')->nullable();
        $table->string('lieu')->nullable();
        $table->date('dateLimite')->nullable();
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stages');
    }
};
