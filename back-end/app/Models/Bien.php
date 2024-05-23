<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Optional;
use PhpParser\Node\Scalar\String_;
use Ramsey\Collection\Collection;

class Bien extends Model
{
    protected $fillable = [
        'user_id', 'type_id', 'operation_id', 'ville_id', 'titre', 'description', 'adresse', 'superficie', 'prix', 'statut', 'annee_construction'
    ];
    public static function getBiensWithValidatedPublication()
    {
        // Récupérer les biens avec une publication validée incluant les relations 'type' et 'photo'
        return self::whereHas('publication', function ($query) {
            $query->where('validation', true);
        })->with('type', 'photo')->get();
    }


    public function ville()
    {
        return $this->belongsTo(Ville::class,'ville_id');
    }
    public function getVille()
    {
        return $this->ville->nom;
    }
    public function type()
    {
        return $this->belongsTo(Type::class, 'type_id');
    }

    public function maison()
    {
        return $this->hasOne(Maison::class);
    }

    public function appartement()
    {
        return $this->hasOne(Appartement::class);
    }


    public function studio()
    {
        return $this->hasOne(Studio::class);
    }

    public function terrain()
    {
        return $this->hasOne(Terrain::class);
    }

    public function favoris()
    {
        return $this->belongsToMany(User::class, 'favoris', 'bien_id', 'user_id');
    }
    public function messages()
    {
        return $this->hasMany(Message::class);
    }

    public function photo()
    {
        return $this->hasOne(Photo::class);
    }
    public function getUrlImage()
    {
        return $this->photo ? asset('storage/' . $this->photo->src_image) : null;
    }
    
    public function publication()
    {
        return $this->hasOne(Publication::class);
    }
    public function options():BelongsToMany
    {
        return $this->belongsToMany(Option::class);
    }
    public function isFavorite($userId)
    {
        return $this->favoris()->where('user_id', $userId)->exists();
    }

}
