<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\Auth\RedirectAuthenticatedUsersController;
use App\Http\Controllers\BienController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use App\Models\Bien;
use App\Models\Operation;
use App\Models\Type;
use App\Models\Ville;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {

    $biens = Bien::getBiensWithValidatedPublication();
    $types = Type::all();
    $villes = Ville::all();
    $operations = Operation::all();

    // Récupérer les URLs des images pour chaque bien
    foreach ($biens as $bien) {
        $bien->url_image = $bien->getUrlImage();
    }
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'biens' => $biens, 'types' => $types, 'villes' => $villes, 'operations' => $operations
    ]);
})->name('home');

//Route::get('/dashboard', function () {
   // return Inertia::render('Dashboard');
//})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
Route::get('/welcome', [BienController::class,'index']);

Route::get('/biens', [BienController::class,'biens']
)->name('biens');


Route::group(['middleware' => 'auth'], function() {
    Route::inertia('/dashboard', 'Dashboard')->name('dashboard');



    Route::get("/redirectAuthenticatedUsers", [RedirectAuthenticatedUsersController::class, "home"]);

    Route::group(['middleware' => 'checkRole:admin'], function() {
        Route::get('/adminDashboard',[AdminController::class,'index'])->name('adminDashboard');
        Route::get('/publications/{id}', [AdminController::class, 'show'])->name('publications.show');
        Route::get('/utilisateurs',[UserController::class,'getAll'])->name('admin.users');
        Route::delete('/users/{id}',[UserController::class,'destroy'])->name('admin.users.destroy');
        Route::get('/adminDashboard/publications',[AdminController::class,'publications'])->name('adminDashboard.biens');
        Route::delete('/publications/{id}', [AdminController::class, 'destroy'])->name('publications.destroy');
        Route::put('/publications/{id}/validate', [AdminController::class, 'validatePublication'])->name('publications.validate');
        Route::put('/publications/{id}/devalidate', [AdminController::class, 'devalidatePublication'])->name('publications.devalidate');

        // Route::inertia('/adminDashboard','Admin')->name('adminDashboard');
    });
    Route::group(['middleware' => 'checkRole:user'], function() {
        Route::get('/userDashboard',[UserController::class,'index'])->name('userDashboard');
        Route::get('/userBiens',[UserController::class,'biens'])->name('userBiens');
        Route::get('/biens/{id}/is-favorite', [BienController::class, 'isFavorite']);
        Route::get('/accueil', [BienController::class,'biens'])->name('welcome');
        Route::post('/biens/{bien}/add-favoris', [BienController::class, 'addFavoris'])->name('biens.add-favoris');
        Route::get('/biens/create',[BienController::class,'create'])->name('biens.create');
        Route::post('/biens/store',[BienController::class,'store'])->name('biens.store');
        Route::put('/biens/update/{id}',[BienController::class,'update'])->name('biens.update');
        Route::get('/biens/{id}/edit',[BienController::class,'edit'])->name('biens.edit');
        Route::delete('/biens/{id}/destroy',[BienController::class,'destroy'])->name('biens.destroy');
        Route::post('/biens/{id}/toggle-favorite', [BienController::class, 'toggleFavorite'])->name('biens.toggleFavorite');
Route::post('/biens/{id}/add-favorite', [BienController::class, 'addFavorite'])->name('biens.addFavorite');
        Route::get('/ok',[BienController::class,'showall']);
    });
    Route::group(['middleware' => 'checkRole:guest'], function() {
        Route::inertia('/guestDashboard', 'GuestDashboard')->name('guestDashboard');

    });


});
Route::get('/biens/{id}',[BienController::class,'show'])->name('biens.show');
Route::post('filter', [BienController::class, 'filter'])->name('filter');

