<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBienRequest;
use App\Models\Bien;
use App\Models\Favori;
use App\Models\Operation;
use App\Models\Type;
use App\Models\Ville;
use Illuminate\Http\Request;
use App\Http\Requests\WelcomeFilterRequest;
use App\Models\Appartement;
use App\Models\Maison;
use App\Models\Option;
use App\Models\Studio;
use App\Models\Terrain;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class BienController extends Controller
{
    public function showall()
    {
        return Bien::getBiensWithValidatedPublication();
    }
    public function isFavorite($id)
    {


        $bien = Bien::findOrFail($id);

        // Vérifier si le bien est dans les favoris de l'utilisateur actuel
        $isFavorite = $bien->isFavorite(Auth::id());

        return response()->json(['isFavorite' => $isFavorite]);
    }
    public function addFavoris(Request $request, Bien $bien)
    {
        $user = $request->user();

        if ($user->favoris->contains($bien)) {
            $user->favoris()->detach($bien);
            $message = 'Le bien a été retiré des favoris.';
            return redirect()->route('biens.show');
        } else {
            $user->favoris()->attach($bien);
            $message = 'Le bien a été ajouté aux favoris.';
            return redirect()->route('biens.show');
        }


    }
    public function toggleFavorite(Request $request, $id)
    {
        $bien = Bien::findOrFail($id);
        $user = $request->user();

            $bien->url_image = $bien->getUrlImage();
            $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();




        // // Vérifier si l'utilisateur est authentifié
        // if (!$user) {
        //     return redirect()->back()->with('error', 'Vous devez être connecté pour ajouter aux favoris.');
        // }

        // // Ajouter ou supprimer le bien des favoris de l'utilisateur
        if ($user->favoris()->where('bien_id', $bien->id)->exists()) {
            $user->favoris()->detach($bien);
            return redirect()->route('biens.show',$bien->id);
        } else {
            $user->favoris()->attach($bien);
            return redirect()->route('biens.show',$bien->id);
        }

    }


    public  function biens(Request $request)
    {

        $biens = Bien::getBiensWithValidatedPublication();
        $types = Type::all();
        $villes = Ville::all();
        $operations = Operation::all();
        $user= auth()->user();

        // Récupérer les URLs des images pour chaque bien
        foreach ($biens as $bien) {
            $bien->url_image = $bien->getUrlImage();

            if($user){
                $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();
            }else{
                $bien->hasfav = false;
            }

        }

        // Passer les biens à la vue Inertia
        return Inertia::render('Biens', ['biens' => $biens, 'types' => $types, 'villes' => $villes, 'operations' => $operations]);
    }
    public function index(Request $request)
    {
        $biens = Bien::getBiensWithValidatedPublication();
        $types = Type::all();
        $villes = Ville::all();
        $operations = Operation::all();

        // Récupérer les URLs des images pour chaque bien
        foreach ($biens as $bien) {
            $bien->url_image = $bien->getUrlImage();

        }

        // Passer les biens à la vue Inertia
        return Inertia::render('Home', ['biens' => $biens, 'types' => $types, 'villes' => $villes, 'operations' => $operations]);
    }

    public function filter(WelcomeFilterRequest $request)
{
    // Récupérer les données filtrées du formulaire
    $validated = $request->validated();

    // Filtrer les biens en fonction des critères
    $query = Bien::query()->whereHas('publication', function ($query) {
        $query->where('validation', 1);
    });

    if (isset($validated['operation_id'])) {
        $query->where('operation_id', $validated['operation_id']);
    }

    if (isset($validated['type_id'])) {
        $query->where('type_id', $validated['type_id']);
    }

    if (isset($validated['ville_id'])) {
        $query->where('ville_id', $validated['ville_id']);
    }

    if (isset($validated['keyword'])) {
        $query->where(function ($query) use ($validated) {
            $query->where('titre', 'like', '%' . $validated['keyword'] . '%')
                ->orWhere('description', 'like', '%' . $validated['keyword'] . '%');
        });
    }

    if (isset($validated['prixmin'])) {
        $query->where('prix', '>=', $validated['prixmin']);
    }

    if (isset($validated['prixmax'])) {
        $query->where('prix', '<=', $validated['prixmax']);
    }

    $biens = $query->with('type', 'photo')->get();

    // Récupérer les URLs des images pour chaque bien
    foreach ($biens as $bien) {
        $bien->url_image = $bien->getUrlImage();


    }
    foreach ($biens as $bien) {
        $bien->villes= $bien->getVille();



    }


    $types = Type::all();
    $villes = Ville::all();
    $operations = Operation::all();

    // Retourner les biens filtrés en tant que réponse JSON
    return response()->json(['biens' => $biens, 'types' => $types, 'villes' => $villes, 'operations' => $operations]);
}

    public function show($id)
    {

        $user = auth()->user();
        // Récupérer le bien spécifique en fonction de son ID
        $bien = Bien::with('type', 'photo')->findOrFail($id);

        // Récupérer l'URL de l'image pour le bien
        $bien->url_image = $bien->getUrlImage();
        $bien->villes= $bien->getVille();
        if($user){
            $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();
        }else{
            $bien->hasfav = false;
        }

        if($bien->type_id===1){

            $bien->etage=$bien->appartement->etage;
            $bien->nbrchambres=$bien->appartement->nbrchambres;
            

        }
        if($bien->type_id===2){
            $bien->nbrchambres=$bien->maison->nbrchambres;
            $bien->nbrsallesbain=$bien->maison->nbrsallesbain;
            $bien->nbrgarage= $bien->maison->nbrgarage;

        }
        if($bien->type_id===3){
            $bien->etage=$bien->studio->etage;
        }
        // Passer les détails du bien à la vue Inertia
        return Inertia::render('Details', ['bien' => $bien,'options'=>$bien->options]);
    }
    public function store(StoreBienRequest $request)
    {

        // Validation des données
        $src_image = $request->file('src_image')->store('images', 'public');


        // Créer le bien
        $bien = Bien::create([
            'user_id' => auth()->id(),
            'type_id' => $request->type_id,
            'operation_id' => $request->operation_id,
            'ville_id' => $request->ville_id,
            'titre' => $request->titre,
            'description' => $request->description,
            'prix' => $request->prix,
            'annee_construction' => $request->annee_construction,
            'superficie' => $request->superficie,
            'adresse' => $request->adresse,
            'statut' => $request->statut,
        ]);

        // Ajouter la photo
        $bien->photo()->create(['src_image' => $src_image]);

        // Attacher les options sélectionnées
        if ($request->has('options')) {
            $bien->options()->sync($request->options);
        }

        // Insérer les données spécifiques en fonction du type de bien
        switch ($request->type_id) {
            case 1: // Appartement

                Appartement::create([
                    'bien_id' => $bien->id,
                    'etage' => $request->etage,
                    'nbrchambres' => $request->nbrchambres,
                ]);

                break;
            case 2: // Maison
                Maison::create([
                    'bien_id' => $bien->id,
                    'nbrchambres' => $request->nbrchambres,
                    'nbrsallesbain' => $request->nbrsallesbain,
                    'nbrgarage' => $request->nbrgarage,
                ]);
                break;
            case 3: // Studio
                Studio::create([
                    'bien_id' => $bien->id,
                    'etage' => $request->etage,
                ]);
                break;
            case 4: // Terrain
                Terrain::create([
                    'bien_id' => $bien->id,
                ]);
                break;
        }


        return  redirect()->route('userBiens')->with('success','Succès!! Le bien a été bien enregistré');
    }

    public function update(StoreBienRequest $request, $id)
    {
        // Trouver le bien par ID
        $bien = Bien::findOrFail($id);

        // Mettre à jour les informations du bien
        $bien->update([
            'user_id' => auth()->id(),
            'type_id' => $request->type_id,
            'operation_id' => $request->operation_id,
            'ville_id' => $request->ville_id,
            'titre' => $request->titre,
            'description' => $request->description,
            'prix' => $request->prix,
            'annee_construction' => $request->annee_construction,
            'superficie' => $request->superficie,
            'adresse' => $request->adresse,
            'statut' => $request->statut,
        ]);

        // Mettre à jour la photo si une nouvelle image est téléchargée
        if ($request->hasFile('src_image')) {
            $imagePath = $request->file('src_image')->store('images', 'public');
            if ($bien->photo) {
                // Supprimer l'ancienne image
                Storage::disk('public')->delete($bien->photo->src_image);
                $bien->photo()->update(['src_image' => $imagePath]);
            } else {
                $bien->photo()->create(['src_image' => $imagePath]);
            }
        }

        // Synchroniser les options sélectionnées
        $bien->options()->sync($request->options);

        // Mettre à jour ou créer les informations spécifiques en fonction du type de bien
        switch ($request->type_id) {
            case 1: // Appartement
                $bien->appartement()->updateOrCreate(
                    ['bien_id' => $bien->id],
                    ['etage' => $request->etage, 'nbrchambres' => $request->nbrchambres]
                );
                break;
            case 2: // Maison
                $bien->maison()->updateOrCreate(
                    ['bien_id' => $bien->id],
                    ['nbrchambres' => $request->nbrchambres, 'nbrsallesbain' => $request->nbrsallesbain, 'nbrgarage' => $request->nbrgarage]
                );
                break;
            case 3: // Studio
                $bien->studio()->updateOrCreate(
                    ['bien_id' => $bien->id],
                    ['etage' => $request->etage]
                );
                break;
            case 4: // Terrain
                $bien->terrain()->updateOrCreate(
                    ['bien_id' => $bien->id]
                );
                break;
        }

        // Rediriger l'utilisateur avec un message de succès
        return redirect()->route('userBiens')->with('success', 'Succès !! Le bien a été bien mis à jour');
    }

    public function edit($id)
    {
        $bien = Bien::with('options')->findOrFail($id);

        $types = Type::all();
        $villes = Ville::all();
        $operations = Operation::all();
        $options = Option::all();
        if($bien->type_id===1){

            $bien->etage=$bien->appartement->etage;
            $bien->nbrchambres=$bien->appartement->nbrchambres;

        }
        if($bien->type_id===2){
            $bien->nbrchambres=$bien->maison->nbrchambres;
            $bien->nbrsallesbain=$bien->maison->nbrsallesbain;
            $bien->nbrgarage=$bien->maison->nbrgarage;

        }

        return Inertia::render('Edit', [
            'bien' => $bien,
            'types' => $types,
            'villes' => $villes,
            'operations' => $operations,
            'options' => $options
        ]);
    }

    public function destroy($id)
    {
        $user = auth()->user();
        $bien = Bien::findOrFail($id);

        // Vérifiez si l'utilisateur est le propriétaire du bien
        if ($bien->user_id !== auth()->id()) {
            return response()->json(['error' => 'Vous n\'êtes pas autorisé à supprimer ce bien.'], 403);
        }

        // Supprimer le bien et ses relations
        $bien->delete();


        $biens = Bien::where('user_id', $user->id)->with('type', 'photo')->get();
        foreach ($biens as $bien) {
            $bien->villes= $bien->getVille();
            $bien->url_image = $bien->getUrlImage();
            $bien->hasfav = $user->favoris()->where('bien_id', $bien->id)->exists();
        }
        // Redirection vers la page des biens de l'utilisateur avec un message de succès
        return to_route('userBiens');
    }
    public function create(){
        $types = Type::all();
        $villes = Ville::all();
        $operations = Operation::all();
        $options= Option::all();
        return Inertia::render('Create', ['types' => $types, 'villes' => $villes, 'operations' => $operations,'options'=>$options]);
    }


}
