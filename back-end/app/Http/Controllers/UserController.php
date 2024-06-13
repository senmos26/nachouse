<?php

namespace App\Http\Controllers;

use App\Models\Appartement;
use App\Models\Bien;
use App\Models\Maison;
use App\Models\Message;
use App\Models\Studio;
use App\Models\Terrain;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();


        $biens = Bien::where('user_id', $user->id)->get();


        $totalMaisons = $biens->filter(function($bien) {
            return $bien->maison !== null;
        })->count();

        $totalAppartements = $biens->filter(function($bien) {
            return $bien->appartement !== null;
        })->count();

        $totalStudios = $biens->filter(function($bien) {
            return $bien->studio !== null;
        })->count();

        $totalTerrains = $biens->filter(function($bien) {
            return $bien->terrain !== null;
        })->count();

        // Compter les messages spécifiques à l'utilisateur
        $totalMessages = Message::where('user_id', $user->id)->count();

        // Préparer les statistiques
        $stats = [
            'totalMaisons' => $totalMaisons,
            'totalAppartements' => $totalAppartements,
            'totalStudios' => $totalStudios,
            'totalTerrains' => $totalTerrains,
            'totalMessages' => $totalMessages,
        ];

        // Renvoyer les statistiques à la vue AdminDashboard via Inertia
        return Inertia::render('UserDashboard', [
            'stats' => $stats
        ]);
    }
    public function biens()
    {
        $user = auth()->user();

        $biens = Bien::where('user_id', $user->id)->with('type', 'photo')->get();
        foreach ($biens as $bien) {
            $bien->villes= $bien->getVille();
            $bien->url_image = $bien->getUrlImage();
            $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();
        }

        return Inertia::render('UserBiens', [
            'biens' =>  $biens,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {

    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    { $user = User::findOrFail($id);

        // Supprimer les biens associés
        foreach ($user->biens as $bien) {
            $bien->delete();
        }

        // Supprimer les messages associés
        foreach ($user->messages as $message) {
            $message->delete();
        }

        // Supprimer d'autres entités associées si nécessaire
        // foreach ($user->otherEntities as $entity) {
        //     $entity->delete();
        // }

        // Enfin, supprimer l'utilisateur
        $user->delete();
        return redirect()->route('adminDashboard.biens');
    }
    public  function  getAll()
    {
        $users = User::all();
        return Inertia::render('Users',["users"=>$users] );
    }
}
