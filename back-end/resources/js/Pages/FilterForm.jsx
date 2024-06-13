import React, { useState } from 'react';
import axios from 'axios';
import { Inertia } from '@inertiajs/inertia';

function FilterForm({ types, villes, operations, setBiens }) {
    const [formData, setFormData] = useState({
        operation_id: '',
        type_id: '',
        ville_id: '',
        keyword: '',
        prixmin: '',
        prixmax: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);
        setErrorMessage('');

        try {
            const response = await fetch('http://127.0.0.1:8000/api/filter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            console.log(formData);
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des données');
            }
            const data = await response.json();
            setBiens(data.biens);
            console.log("success"); // Gérer la réponse de l'API
            if (window.location.pathname !== '/biens') {

                Inertia.visit('/biens',);
            }
        } catch (error) {
            setErrorMessage(error.response);

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="container mx-auto py-2" method='post'>
            <div className="flex justify-center mb-4">
                {operations.map((operation) => (
                    <div key={operation.id} className="mr-2  ">
                        <input
                            type="checkbox"
                            value={operation.id}
                            name="operation_id"
                            onChange={handleChange}
                            className="mr-1"
                        />
                        <label className="text-black text-2xl">{operation.nom}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-center flex-wrap">
                <div className="flex mb-1">
                    <select
                        name="type_id"
                        onChange={handleChange}
                        className="mr-1 py-2 px-3 border rounded focus:outline-none focus:shadow-outline"
                    >
                        <option value="">Sélectionnez un type</option>
                        {types.map((type) => (
                            <option key={type.id} value={type.id}>
                                {type.nom}
                            </option>
                        ))}
                    </select>
                    <select
                        name="ville_id"
                        onChange={handleChange}
                        className="mr-1 py-2 px-3 border rounded focus:outline-none focus:shadow-outline"
                    >
                        <option value="">Ville</option>
                        {villes.map((ville) => (
                            <option key={ville.id} value={ville.id}>
                                {ville.nom}
                            </option>
                        ))}
                    </select>
                    <input
                        type="text"
                        name="keyword"
                        onChange={handleChange}
                        className="py-2 px-3 border rounded focus:outline-none focus:shadow-outline"
                        placeholder="Autre filtre..."
                    />
                    <button
                        type="submit"
                        className="bg-[#20334F]
                         text-white font-bold py-2 px-4 ml-1 rounded focus:outline-none focus:shadow-outline"
                    >
                        Rechercher
                    </button>
                </div>

                <div className="flex justify-center">
                    <input
                        type="number"
                        name="prixmin"
                        onChange={handleChange}
                        className="mr-4 py-2 px-4 border rounded focus:outline-none focus:shadow-outline"
                        placeholder="Prix minimum"
                    />
                    <input
                        type="number"
                        name="prixmax"
                        onChange={handleChange}
                        className="mr-4 py-2 px-4 border rounded focus:outline-none focus:shadow-outline"
                        placeholder="Prix Maximum"
                    />
                </div>
            </div>

            {isLoading && <div className="mt-2 text-center">Chargement en cours...</div>}
            {errorMessage && <div className="mt-2 text-red-500">{errorMessage}</div>}
        </form>
    );
}

export default FilterForm;
