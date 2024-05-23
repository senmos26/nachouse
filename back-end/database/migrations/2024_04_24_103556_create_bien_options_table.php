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
//        Schema::create('bien_option', function (Blueprint $table) {
//            $table->unsignedBigInteger('bien_id');
//            $table->unsignedBigInteger('id_option');
//            $table->foreign('bien_id')->references('id')->on('biens')->onDelete('cascade');
//            $table->foreign('option_id')->references('id')->on('options')->onDelete('cascade');
//            $table->primary(['bien_id','option_id']);
//        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bien_options');
    }
};
