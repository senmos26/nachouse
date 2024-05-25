<?php

namespace App\Http\Controllers;

use App\Models\Studio;
use App\Models\Appartement;
use App\Models\Maison;
use App\Models\Message;
use App\Models\Publication;
use App\Models\Terrain;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $stats = [
            'totalUsers' => User::count(),
            'totalMaisons' => Maison::count(),
            'totalAppartements' => Appartement::count(),
            'totalStudios' => Studio::count(),
            'totalTerrains' => Terrain::count(),
            'totalMessages' => Message::count(),
        ];

        return Inertia::render('AdminDashboard', [

            'stats' => $stats
        ]);

    }

    public function validatePublication($id)
    {
        $publication = Publication::find($id);

        // Vérifier si la publication existe
        if (!$publication) {
            return Inertia::render('Publications', [
                'publications' => Publication::with('bien')->get(),
                'message' => 'La publication n\'existe pas',
            ]);
        }

        // Mettre à jour le statut de validation de la publication
        $publication->validation = 1;
        $publication->save();

        // Retourner une réponse appropriée
        return Inertia::render('Publications', [
            'publications' => Publication::with('bien')->get(),
            'message' => 'La publication a été validée avec succès',
        ]);
    }

    public function devalidatePublication($id)
    {
        $publication = Publication::findOrFail($id);
        if (!$publication) {
            return Inertia::render('Publications', [
                'publications' => Publication::with('bien')->get(),
                'message' => 'La publication n\'existe pas',
            ]);
        }
        $publication->validation = 0;
        $publication->save();

        return Inertia::render('Publications', [
            'publications' => Publication::with('bien')->get(),
            'message' => 'La publication a été dévalidée avec succès',
        ]);
    }
    // public function putvalidate(Request $request, $id)
    // {
    //     // Trouver la publication par son ID
    //     $publication = Publication::find($id);

    //     // Vérifier si la publication existe
    //     if (!$publication) {
    //         return Inertia::render('Publications', [
    //             'publications' => Publication::with('bien')->get(),
    //             'message' => 'La publication n\'existe pas',
    //         ]);
    //     }

    //     // Mettre à jour le statut de validation de la publication
    //     $publication->validation = 1;
    //     $publication->save();

    //     // Retourner une réponse appropriée
    //     return Inertia::render('Publications', [
    //         'publications' => Publication::with('bien')->get(),
    //         'message' => 'La publication a été validée avec succès',
    //     ]);
    // }

    public function publications(){
        // Récupérer toutes les publications avec les détails des biens
        $publications = Publication::with('bien')->get();

        // Récupérer l'utilisateur authentifié
        $user = auth()->user();

        // Parcourir les publications et ajouter des détails supplémentaires pour chaque bien
        foreach ($publications as $publication) {
            $bien = $publication->bien;

            // Ajouter la ville du bien
            $bien->villes = $bien->getVille();

            // Ajouter l'URL de l'image du bien
            $bien->url_image = $bien->getUrlImage();

            // Vérifier si le bien est dans les favoris de l'utilisateur authentifié
            $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();
        }

        // Retourner les données à la vue
        return Inertia::render('Publications', [
            'publications' => $publications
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
        //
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
    {dd(Publication::findOrFail($id));
        $publication = Publication::findOrFail($id);
        $publication->delete();

        return redirect()->back()->with('message', 'Publication supprimée avec succès.');
    }
}
