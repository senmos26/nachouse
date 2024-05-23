import React, { useState, useMemo, useEffect } from 'react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import SideBarUser from '@/Components/SideBarUser';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import { InertiaLink } from '@inertiajs/inertia-react';

export default function UserBiens({ auth, biens ,success}) {

    const [displaySuccess,setDisplaySuccess]=useState(success);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const { props } = usePage();

    // Update displaySuccess when success prop changes
    useEffect(() => {
        setDisplaySuccess(success);

        if (success) {
            const timer = setTimeout(() => {
                setDisplaySuccess(null);
            }, 5000);

            // Clean up the timer if the component unmounts
            return () => clearTimeout(timer);
        }
    }, [success]);

    // States for filtering
    const [searchTitre, setSearchTitre] = useState("");
    const [searchType, setSearchType] = useState("");

    // State for sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

    // Function to handle sorting
    const sortedBiens = useMemo(() => {
        let sortableItems = [...biens];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [biens, sortConfig]);

    // Filter items
    const filteredBiens = sortedBiens.filter(bien =>
        bien.titre.toLowerCase().includes(searchTitre.toLowerCase()) &&
        bien.type.nom.toLowerCase().includes(searchType.toLowerCase())
    );

    // Calculate total pages
    const totalPages = Math.ceil(filteredBiens.length / itemsPerPage);

    // Get current items
    const currentItems = filteredBiens.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePrevPage = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };
    const handleDelete = (id) => {
        if (confirm(`Voulez vous supprimer le bien d'id? ${id}`)) {
            router.delete(`/biens/${id}/destroy`);
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
                            {displaySuccess && (
                                <div className='py-2 px-4 text-white rounded mb-4 bg-green-400 '>{displaySuccess}</div>
                            )}
                            <div className="mb-4 flex space-x-4">
                                <input
                                    type="text"
                                    placeholder="Filtrer par titre"
                                    value={searchTitre}
                                    onChange={(e) => setSearchTitre(e.target.value)}
                                    className="p-2 border border-gray-300 rounded"
                                />
                                <input
                                    type="text"
                                    placeholder="Filtrer par type"
                                    value={searchType}
                                    onChange={(e) => setSearchType(e.target.value)}
                                    className="p-2 border border-gray-300 rounded"
                                />
                            </div>
                            <div className="overflow-x-auto">
                                <table className="table-auto w-full border-collapse">
                                    <thead>
                                        <tr>
                                            <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('id')}>ID</th>
                                            <th className="px-4 py-2">Image</th>
                                            <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('titre')}>Titre</th>
                                            <th className="px-4 py-2">Description</th>
                                            <th className="px-4 py-2">Adresse</th>
                                            <th className="px-4 py-2">Ville</th>
                                            <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('superficie')}>Superficie</th>
                                            <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('prix')}>Prix</th>
                                            <th className="px-4 py-2 cursor-pointer" onClick={() => requestSort('type.nom')}>Type</th>
                                            <th className="px-4 py-2">Favori</th>
                                            <th className="px-4 py-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentItems.map(bien => (
                                            <tr key={bien.id}>
                                                <td className="border px-4 py-2">{bien.id}</td>
                                                <td className="border px-4 py-2">
                                                    {bien.url_image && (
                                                        <img src={bien.url_image} alt={bien.titre} className="" style={{ height:50,width:100 }} />
                                                    )}
                                                </td>
                                                <td className="border px-4 py-2">{bien.titre}</td>
                                                <td className="border px-4 py-2">{bien.description}</td>
                                                <td className="border px-4 py-2">{bien.adresse}</td>
                                                <td className="border px-4 py-2">{bien.villes}</td>
                                                <td className="border px-4 py-2">{bien.superficie}</td>
                                                <td className="border px-4 py-2">{bien.prix}</td>
                                                <td className="border px-4 py-2">{bien.type.nom}</td>
                                                <td className="border px-4 py-2">{bien.hasfav ? "oui" : "non"}</td>
                                                <td className="border px-4 py-2">
                                                    <InertiaLink className="text-blue-500 mr-2" href={`/biens/${bien.id}`}>
                                                        <FaEye />
                                                    </InertiaLink>
                                                    <InertiaLink className="text-orange-500 mr-2">
                                                        <FaEdit />
                                                    </InertiaLink>
                                                    <button className="text-red-500" onClick={() => handleDelete(bien.id)}>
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
