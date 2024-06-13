import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import SideBarUser from '@/Components/SideBarUser';
import { FaTrash } from 'react-icons/fa';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import { Head, router, usePage } from "@inertiajs/react";
import Sidebar from "@/Components/SideBar";

export default function Users({ users, auth }) {
    const [gridApi, setGridApi] = useState(null);
    const [gridColumnApi, setGridColumnApi] = useState(null);
    const [displaySuccess, setDisplaySuccess] = useState('');
    const [displayError, setDisplayError] = useState(''); // Add state for error message

    useEffect(() => {
        if (displaySuccess) {
            const timer = setTimeout(() => {
                setDisplaySuccess(null);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [displaySuccess]);

    useEffect(() => {
        if (displayError) {
            const timer = setTimeout(() => {
                setDisplayError(null);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [displayError]);

    const handleDelete = useCallback((id) => {
        if (confirm(`Voulez-vous supprimer l'utilisateur d'ID ${id} ?`)) {
            router.delete(`/users/${id}`)
                .then(() => {
                    const rowNode = gridApi.getRowNode(id);
                    if (rowNode) {
                        gridApi.applyTransaction({ remove: [rowNode.data] });
                    }
                    setDisplaySuccess("Utilisateur supprimé avec succès");
                })
                .catch(error => {
                    console.error('Erreur lors de la suppression de l\'utilisateur:', error);
                    setDisplayError("Erreur lors de la suppression de l'utilisateur. Veuillez réessayer.");
                });
        }
    }, [gridApi]);

    const columnDefs = useMemo(() => [
        { headerName: 'ID', field: 'id', sortable: true, filter: true, cellStyle: { textAlign: 'center' } },
        { headerName: 'Nom', field: 'name', sortable: true, filter: true },
        { headerName: 'Email', field: 'email', sortable: true, filter: true },
        { headerName: 'Tel', field: 'tel', sortable: true, filter: true },
        {
            headerName: 'Actions',
            field: 'id',
            cellRenderer: ({ value }) => (
                <div className="flex justify-center items-center">
                    <button className="text-red-500 text-2xl" onClick={() => handleDelete(value)}>
                        <FaTrash />
                    </button>
                </div>
            ),
            cellStyle: { textAlign: 'center' }
        }
    ], [handleDelete]);

    const onGridReady = useCallback((params) => {
        setGridApi(params.api);
        setGridColumnApi(params.columnApi);
    }, []);

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Liste des utilisateurs" />
            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">Liste des utilisateurs</h1>
                            {displaySuccess && (
                                <div className="mb-4 text-green-500">
                                    {displaySuccess}
                                </div>
                            )}
                            {displayError && (
                                <div className="mb-4 text-red-500">
                                    {displayError}
                                </div>
                            )}
                            <div className="ag-theme-alpine" style={{ height: 400, width: 1000 }}>
                                <AgGridReact
                                    rowData={users}
                                    columnDefs={columnDefs}
                                    onGridReady={onGridReady}
                                    rowHeight={50}
                                />
                            </div>
                        </div>
                    </div>
                    <Sidebar />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
