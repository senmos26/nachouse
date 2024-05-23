<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appartement extends Model
{
    use HasFactory;
    protected $fillable = [
        'bien_id', 'etage', 'nbrchambres'
    ];
    public function Bien()
    {
        return $this->belongsTo(Bien::class);
    }
}
