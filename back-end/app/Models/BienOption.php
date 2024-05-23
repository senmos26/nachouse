<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BienOption extends Model
{
    protected $fillable = [
        'bien_id', 'option_id'
    ];
    use HasFactory;
}
