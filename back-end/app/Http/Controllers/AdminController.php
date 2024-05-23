<?php

namespace App\Http\Controllers;

use App\Models\Studio;
use App\Models\Appartement;
use App\Models\Maison;
use App\Models\Message;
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
    public function publications(){
        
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
    {
        //
    }
}
