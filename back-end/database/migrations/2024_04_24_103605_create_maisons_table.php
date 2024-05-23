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
//        Schema::create('maisons', function (Blueprint $table) {
//            $table->id();
//            $table->unsignedBigInteger('bien_id');
//            $table->integer('nbr_chambres');
//            $table->integer('nbr_salles_bain');
//            $table->foreign('bien_id')->references('id')->on('biens')->onDelete('cascade');
//            $table->timestamps();
//        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maisons');
    }
};
