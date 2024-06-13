import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import SideBarUser from '@/Components/SideBarUser';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';
import { RiDeleteBin5Line } from "react-icons/ri";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import { Head, router, usePage } from "@inertiajs/react";
import Sidebar from "@/Components/SideBar";

export default function Publications({ publications, auth, message }) {
    const [displaySuccess, setDisplaySuccess] = useState(message);
    const { props } = usePage();
    const [gridApi, setGridApi] = useState(null);
    const [gridColumnApi, setGridColumnApi] = useState(null);

    useEffect(() => {
        if (displaySuccess) {
            const timer = setTimeout(() => {
                setDisplaySuccess(null);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [displaySuccess]);

    const handleDelete = useCallback((id) => {
        if (confirm(`Voulez-vous supprimer la publication d'ID ${id} ?`)) {
            router.delete(`/publications/${id}`);
            setDisplaySuccess("Publication supprimée avec succès");
        }
    }, []);

    const columnDefs = useMemo(() => [
        { headerName: 'ID', field: 'id', sortable: true, filter: true, cellStyle: { textAlign: 'center',fontSize:20, marginTop: 22 } },
        {
            headerName: 'Image',
            field: 'bien.url_image',
            autoHeight: true,
            filter:false,
            cellRenderer: ({ value }) => value ? <img src={value} alt="bien" style={{ height: 100, width: 200 }} /> : <p>Pas d'image</p>,
            cellStyle: { textAlign: 'center' }
        },
        { headerName: 'Titre', field: 'bien.titre', sortable: true, filter: true, cellStyle: { textAlign: 'center',fontSize:20, marginTop: 22 } },
        { headerName: 'Date de création', field: 'created_at', sortable: true, filter: true, cellStyle: { textAlign: 'center',fontSize:20, marginTop: 22 } },
        {
            headerName: 'Validation',
            field: 'validation',
            cellRenderer: ({ value }) => value ?
            <button type="button" class="text-white bg-gradient-to-r from-green-600 via-green-600 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none dark:focus:ring-green-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Validée</button>
               :
               <button type="button" class="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none dark:focus:ring-red-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Non Validée</button>
       ,
        cellStyle
:
    {
        textAlign: 'center', marginTop
    :
        22
    }
},
        {
            headerName: 'Actions',
            field: 'id',
            cellRenderer: ({ value }) =>
                <div className="flex space-x-2 justify-center">
                   <button type="button" class="text-white bg-gradient-to-r from-blue-400
                    via-blue-600 to-blue-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none
                     focus:ring-blue-200 dark:focus:ring-blue-700 shadow-lg shadow-blue-5400/50 dark:shadow-lg
                      dark:shadow-blue-500/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 " onClick={() => router.get(`/publications/${value}`)} title='voir les détails'>Voir les Détails</button>
                   
                    <button className="text-red-500 text-3xl" onClick={() => handleDelete(value)} title='supprimer'>
                    <RiDeleteBin5Line />
                    </button>
                </div>,
            cellStyle: { textAlign: 'center', marginTop: 22 }
        }
    ], [handleDelete]);

    const onGridReady = useCallback((params) => {
        setGridApi(params.api);
        setGridColumnApi(params.columnApi);
        params.api.sizeColumnsToFit(); // Ajuste les colonnes pour s'adapter à l'espace disponible

        // Ajuste automatiquement la hauteur des lignes en fonction du contenu
        params.api.forEachNode((node) => {
            node.setRowHeight(50); // Hauteur par défaut des lignes
            params.api.onRowHeightChanged();
        });
    }, []);

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Publications</h2>}>
            <Head title="Publications" />
            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">Publications</h1>
                            {displaySuccess && (
                                <div className="py-2 px-4 text-white rounded mb-4 bg-green-400">{displaySuccess}</div>
                            )}
                            <div className="ag-theme-alpine" style={{ height: 800, width: '100%' }}>
                                <AgGridReact
                                    rowData={publications}
                                    columnDefs={columnDefs}
                                    pagination={true}
                                    paginationPageSize={5}
                                    onGridReady={onGridReady}
                                    domLayout='autoHeight'
                                    defaultColDef={{
                                        flex: 1,
                                        minWidth: 100,
                                        filter: true,
                                        sortable: true,
                                        resizable: true,
                                        floatingFilter: true // Active la barre de recherche sous chaque entête de colonne
                                    }}
                                    enableFilter={true}
                                    animateRows={true}
                                    rowSelection="single"
                                    rowHeight={100}
                                />
                            </div>
                        </div>
                    </div>
                    <Sidebar/>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
