<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bien;
use App\Models\Maison;
use Illuminate\Http\Request;

class BienController extends Controller
{
    public function index()
    {

        $biens = Bien::with('type')->get();



        return view('affichage', compact('biens'));
    }
}
