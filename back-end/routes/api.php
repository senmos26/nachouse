<?php

use App\Http\Controllers\BienController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::post('filter',[BienController::class,'filter'])->name('filter');


Route::post('/filter', [BienController::class, 'filter'])->name('filter');

Route::get('/biens/{id}/is-favorite', [BienController::class, 'isFavorite']);

// Route pour ajouter/supprimer un bien des favoris
Route::post('/biens/{id}/toggle-favorite', [BienController::class, 'addFavorite'])->name('biens.toggleFavorite');
//Route::get('/ok',function (){
//
//    return auth()->user();
//});
