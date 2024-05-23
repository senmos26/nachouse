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

          Schema::create('biens', function (Blueprint $table) {
             $table->id();
             $table->unsignedBigInteger('user_id');
              $table->unsignedBigInteger('type_id');
             $table->unsignedBigInteger('operation_id');
             $table->unsignedBigInteger('ville_id');
            $table->string('titre');
               $table->text('description');
             $table->string('ville');
           $table->string('adresse');
              $table->float('superficie');
             $table->decimal('prix', 10, 2);
            $table->boolean('statut');
             $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('type_id')->references('id')->on('types')->onDelete('cascade');
             $table->foreign('operation_id')->references('id')->on('operations')->onDelete('cascade');
           $table->foreign('ville_id')->references('id')->on('villes')->onDelete('cascade');

              $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('biens');
    }
};
