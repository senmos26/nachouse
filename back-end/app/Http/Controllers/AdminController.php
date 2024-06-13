<?php

namespace App\Http\Controllers;

use App\Models\Bien;
use App\Models\Studio;
use App\Models\Appartement;
use App\Models\Maison;
use App\Models\Message;
use App\Models\Publication;
use App\Models\Terrain;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function index()
    {
        $stats = [
            'totalUsers' => DB::table('users')->count(),
            'totalMaisons' => Bien::where('type_id', 2)->count(),
            'totalAppartements' => Bien::where('type_id', 1)->count(),
            'totalStudios' => Bien::where('type_id', 3)->count(),
            'totalTerrains' => Bien::where('type_id', 4)->count(),
            'totalMessages' => DB::table('messages')->count(),
        ];

        $biensByMonth = Bien::select(
            DB::raw('count(id) as count'),
            DB::raw('MONTH(created_at) as month'),
            'type_id'
        )
            ->groupBy('month', 'type_id')
            ->get();

        return inertia('AdminDashboard', [

            'stats' => $stats,
            'biensByMonth' => $biensByMonth,
        ]);
    }



    public function validatePublication($id)
    {
        $publication = Publication::find($id);

        // Vérifier si la publication existe
        if (!$publication) {
            return redirect()->route('publications.show',$id);
        }

        // Mettre à jour le statut de validation de la publication
        $publication->validation = 1;
        $publication->raison_devalidation = null; // Effacer la raison de dévalidation si elle existait
        $publication->save();

        // Retourner une réponse appropriée
        return redirect()->route('publications.show',$id);
    }

    public function devalidatePublication(Request $request, $id)
    {
        $publication = Publication::findOrFail($id);

        // Vérifier si la publication existe
        if (!$publication) {
            return redirect()->route('publications.show',$id);
        }

        // Valider la demande pour s'assurer que la raison de dévalidation est fournie
        $request->validate([
            'raison_devalidation' => 'required|string|max:255',
        ]);

        // Mettre à jour le statut de validation et ajouter la raison de dévalidation
        $publication->validation = 0;
        $publication->raison_devalidation = $request->input('raison_devalidation');
        $publication->save();

        // Retourner une réponse appropriée
        return redirect()->route('publications.show',$id);
    }


    public  function show($id)
    {
        $bien = Bien::with('type', 'photo', 'options')->findOrFail($id);

        $bien->url_image = $bien->getUrlImage();
        $bien->villes = $bien->getVille();
        $bien->validation= $bien->publication->validation;
        $bien->pubid=$bien->publication->id;

        if ($bien->type_id === 1) {
            $bien->etage = $bien->appartement->etage;
            $bien->nbrchambres = $bien->appartement->nbrchambres;
        }

        if ($bien->type_id === 2) {
            $bien->nbrchambres = $bien->maison->nbrchambres;
            $bien->nbrsallesbain = $bien->maison->nbrsallesbain;
        }

        return Inertia::render('DetailPub', ['bien' => $bien, 'options' => $bien->options]);
    }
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
    {
        $publication = Publication::findOrFail($id);
        $publication->delete();

        return redirect()->back()->with('message', 'Publication supprimée avec succès.');
    }
}
