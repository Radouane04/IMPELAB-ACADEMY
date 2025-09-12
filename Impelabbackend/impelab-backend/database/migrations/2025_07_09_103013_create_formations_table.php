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
    Schema::create('formations', function (Blueprint $table) {
        $table->id();
        $table->string('intitule');
        $table->text('objectifs')->nullable();
        $table->text('contenu')->nullable();
        $table->string('duree')->nullable();
        $table->text('prerequis')->nullable();
        $table->string('format')->nullable();
        $table->string('publicCible')->nullable();
        $table->float('prix')->nullable();
        $table->date('dateDebut')->nullable();
        $table->date('dateFin')->nullable();
        $table->integer('placesDisponibles')->nullable();
        $table->string('formateur')->nullable();
        $table->text('presentation_formateur')->nullable();
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('formations');
    }
};
