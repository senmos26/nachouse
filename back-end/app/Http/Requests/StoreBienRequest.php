<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBienRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'type_id' => 'required|exists:types,id',
            'operation_id' => 'required|exists:operations,id',
            'ville_id' => 'required|exists:villes,id',
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
            'prix' => 'required|numeric|min:0|max:1000000000',
            'annee_construction' => 'nullable|date',
            'superficie' => 'required|numeric|min:0|max:100000000',
            'adresse' => 'required|string|max:255',
            'options' => 'array',
            'options.*' => 'exists:options,id',
            'statut' => 'required|boolean',
            'src_image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',// Ajout de la validation pour l'image
        ];
        switch ($this->input('type_id')) {

            case '1': // Appartement
                $rules['etage'] = 'required|integer|min:0|max:200';
                $rules['nbrchambres'] = 'required|integer|min:0|max:200';
                break;
                case '2': // Maison
                    $rules['nbrchambres'] = 'required|integer|min:2000';
                    $rules['nbrsallesbain'] = 'required|integer|min:200';
                    $rules['nbrgarage'] = 'nullable|integer|min:200';
                    break;
            case '3': // Studio
                $rules['etage'] = 'required|integer|min:0';
                break;
            case '4': // Terrain
                break;
        }

        return $rules;
    }
    public function messages()
    {
        return [
            'type_id.required' => 'Le type de bien est obligatoire.',
            'type_id.exists' => 'Le type de bien sélectionné est invalide.',
            'operation_id.required' => 'Le type d\'opération est obligatoire.',
            'operation_id.exists' => 'Le type d\'opération sélectionné est invalide.',
            'ville_id.required' => 'La ville est obligatoire.',
            'ville_id.exists' => 'La ville sélectionnée est invalide.',
            'titre.required' => 'Le titre est obligatoire.',
            'description.required' => 'La description est obligatoire.',
            'prix.required' => 'Le prix est obligatoire.',
            'prix.numeric' => 'Le prix doit être un nombre.',
            'superficie.required' => 'La superficie est obligatoire.',
            'superficie.numeric' => 'La superficie doit être un nombre.',
            'adresse.required' => 'L\'adresse est obligatoire.',
            'options.array' => 'Les options doivent être un tableau.',
            'options.*.exists' => 'L\'option sélectionnée est invalide.',
            'nbrchambres.required' => 'Le nombre de chambres est obligatoire.',
            'nbrchambres.integer' => 'Le nombre de chambres doit être un entier.',
            'nbrchambres.min' => 'Le nombre de chambres doit être au moins :min.',
            'nbrsallesbain.required' => 'Le nombre de salles de bain est obligatoire.',
            'nbrsallesbain.integer' => 'Le nombre de salles de bain doit être un entier.',
            'nbrsallesbain.min' => 'Le nombre de salles de bain doit être au moins :min.',
            'nbrgarage.integer' => 'Le nombre de garage doit être un entier.',
            'nbrgarage.min' => 'Le nombre de garage doit être au moins :min.',
            'etage.required' => 'Le numéro d\'étage est obligatoire.',
            'etage.integer' => 'Le numéro d\'étage doit être un entier.',
            'etage.min' => 'Le numéro d\'étage doit être au moins :min.',
            'statut.required' => 'Le statut est obligatoire.',
            'statut.boolean' => 'Le statut doit être un booléen.',
            'src_image.required' => 'L\'image est obligatoire.',
            'src_image.image' => 'Le fichier doit être une image.',
            'src_image.mimes' => 'L\'image doit être au format jpeg, png, jpg ou gif.',
            'src_image.max' => 'L\'image ne doit pas dépasser 2048 kilooctets.',
        ];
    }
}
