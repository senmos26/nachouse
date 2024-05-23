<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Maison extends Model
{
    use HasFactory;
    protected $fillable = [
        'bien_id', 'nbrchambres', 'nbrsallesbain','nbrgarage'
    ];
    public function Bien()
    {
        return $this->belongsTo(Bien::class);
    }
}
