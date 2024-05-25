import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import SideBarUser from '@/Components/SideBarUser';
import { FaTrash, FaCheck, FaTimes } from 'react-icons/fa';

export default function Publications({ publications, auth, message }) {
    const { put } = useForm();
    const [displaySuccess, setDisplaySuccess] = useState(message);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [searchTitre, setSearchTitre] = useState("");
    const [searchValidation, setSearchValidation] = useState("");
    const { props } = usePage();

    useEffect(() => {
        setDisplaySuccess(message);
        if (message) {
            const timer = setTimeout(() => {
                setDisplaySuccess(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    useEffect(() => {
        if (props.publications.length > 0) {
            setCurrentPage(1);
        }
    }, [props.publications]);

    const handleDelete = (id) => {
        if (confirm(`Voulez-vous supprimer la publication d'ID ${id}?`)) {
            router.delete(`/publications/${id}`);
        }
    };

    const handleValidate = (id) => {
        if (confirm(`Voulez-vous valider la publication d'ID ${id}?`)) {
            put(`/publications/${id}/validate`);
        }
    };

    const handleDevalidate = (id) => {
        if (confirm(`Voulez-vous dévalider la publication d'ID ${id}?`)) {
            put(`/publications/${id}/devalidate`);
        }
    };

    const filteredPublications = publications.filter(publication =>
        publication.bien.titre.toLowerCase().includes(searchTitre.toLowerCase()) &&
        (searchValidation === "" || publication.validation.toString() === searchValidation)
    );

    const totalPages = Math.ceil(filteredPublications.length / itemsPerPage);
    const paginatedPublications = filteredPublications.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePrevPage = () => {
        setCurrentPage(prevPage => Math.max(prevPage - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage(prevPage => Math.min(prevPage + 1, totalPages));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}>
            <Head title="Publications" />
            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">Publications</h1>
                            {displaySuccess && (
                                <div className="py-2 px-4 text-white rounded mb-4 bg-green-400">{displaySuccess}</div>
                            )}
                            <div className="mb-4 flex space-x-4">
                                <input
                                    type="text"
                                    placeholder="Filtrer par titre"
                                    value={searchTitre}
                                    onChange={(e) => setSearchTitre(e.target.value)}
                                    className="p-2 border border-gray-300 rounded w-1/3"
                                />
                                <select
                                    value={searchValidation}
                                    onChange={(e) => setSearchValidation(e.target.value)}
                                    className="p-2 border border-gray-300 rounded w-1/3"
                                >
                                    <option value="">Toutes</option>
                                    <option value="1">Validées</option>
                                    <option value="0">En attente</option>
                                </select>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="table-auto w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-200">
                                            <th className="px-4 py-2">ID</th>
                                            <th className="px-4 py-2">Image</th>
                                            <th className="px-4 py-2">Titre</th>
                                            <th className="px-4 py-2">Date de création</th>
                                            <th className="px-4 py-2">Validation</th>
                                            <th className="px-4 py-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedPublications.map(publication => (
                                            <tr key={publication.id} className="hover:bg-gray-100">
                                                <td className="border px-4 py-2">{publication.id}</td>
                                                <td className="border px-4 py-2">
                                                    {publication.bien.url_image && (
                                                        <img src={publication.bien.url_image} alt={publication.bien.titre} className="h-12 w-20 object-cover" />
                                                    )}
                                                </td>
                                                <td className="border px-4 py-2">{publication.bien.titre}</td>
                                                <td className="border px-4 py-2">{publication.created_at}</td>
                                                <td className="border px-4 py-2 text-center">{publication.validation ? <FaCheck className="text-green-500" /> : 'En attente'}</td>
                                                <td className="border px-4 py-2 flex space-x-2 justify-center">
                                                    {publication.validation ? (
                                                        <button className="text-yellow-500" onClick={() => handleDevalidate(publication.id)}>
                                                            Dévalider
                                                        </button>
                                                    ) : (
                                                        <button className="text-blue-500" onClick={() => handleValidate(publication.id)}>
                                                            Valider
                                                        </button>
                                                    )}
                                                    <button className="text-red-500" onClick={() => handleDelete(publication.id)}>
                                                        <FaTrash />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="flex justify-between mt-4">
                                    <button
                                        className="px-4 py-2 bg-gray-300 rounded"
                                        onClick={handlePrevPage}
                                        disabled={currentPage === 1}
                                    >
                                        Précédent
                                    </button>
                                    <span>Page {currentPage} de {totalPages}</span>
                                    <button
                                        className="px-4 py-2 bg-gray-300 rounded"
                                        onClick={handleNextPage}
                                        disabled={currentPage === totalPages}
                                    >
                                        Suivant
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <SideBarUser />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
