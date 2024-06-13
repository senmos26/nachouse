import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import SideBarUser from '@/Components/SideBarUser';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import { Head, router, usePage } from '@inertiajs/react';
import { InertiaLink } from '@inertiajs/inertia-react';



export default function UserBiens({ auth, biens, success }) {
    const [displaySuccess, setDisplaySuccess] = useState('');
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
        if (confirm(`Voulez-vous supprimer le bien d'id ${id} ?`)) {
            router.delete(`/biens/${id}/destroy`);
            setDisplaySuccess("Bien supprimé avec succès");
        }
    }, []);

    const columnDefs = useMemo(() => [
        { headerName: 'ID', field: 'id', sortable: true, filter: true, cellStyle: { textAlign: 'center',marginTop:22 } },
        {
            headerName: 'Image',
            field: 'url_image',
            autoHeight: true,
            cellRenderer: ({ value }) => value ? <img src={value} alt="bien" style={{ height: 100, width: 500 }} /> : <p>Pas d'image</p>,
            cellStyle: { textAlign: 'center', }

        },
        { headerName: 'Titre', field: 'titre', sortable: true, filter: true , cellStyle: { textAlign: 'center',marginTop:22 }},
        { headerName: 'Description', field: 'description', autoHeight: true, sortable: true, filter: true , cellStyle: { textAlign: 'center',marginTop:22 }},
        { headerName: 'Adresse', field: 'adresse', autoHeight: true, sortable: true, filter: true , cellStyle: { textAlign: 'center',marginTop:22 }},
        { headerName: 'Ville', field: 'villes', sortable: true, filter: true , cellStyle: { textAlign: 'center',marginTop:22 }},
        { headerName: 'Superficie', field: 'superficie', sortable: true, filter: true, cellStyle: { textAlign: 'center',marginTop:22 } },
        { headerName: 'Prix', field: 'prix', sortable: true, filter: true, cellStyle: { textAlign: 'center',marginTop:22 } },
        { headerName: 'Type', field: 'type.nom', sortable: true, filter: true, cellStyle: { textAlign: 'center',marginTop:22 } },
        {
            headerName: 'Favori',
            field: 'hasfav',
            cellRenderer: ({ value }) => value ? "oui" : "non", cellStyle: { textAlign: 'center',marginTop:22 }
        },
        {
            headerName: 'Actions',
            field:'id',
            cellRenderer:({value})=>
                <div className={""} style={{ display:"flex" ,justifyContent:"",alignItems:"center"}}>

                    <InertiaLink className="text-blue-500 text-2xl  mr-2 " href={`/biens/${value}`}>
                        <FaEye />
                    </InertiaLink>
                    <InertiaLink className="text-orange-500 mr-2 text-2xl" href={`/biens/${value}/edit`}>
                        <FaEdit />
                    </InertiaLink>
                    <button className="text-red-500 text-2xl" onClick={() => handleDelete(value)}>
                        <FaTrash />
                    </button>
                </div>, cellStyle: { textAlign: 'center',marginTop:34 }

        }
    ], [handleDelete]);

    const onGridReady = useCallback((params) => {
        setGridApi(params.api);
        setGridColumnApi(params.columnApi);
        params.api.sizeColumnsToFit();  // Ajuste les colonnes pour s'adapter à l'espace disponible

        // Ajuste automatiquement la hauteur des lignes en fonction du contenu
        params.api.forEachNode((node) => {
            node.setRowHeight(50); // Hauteur par défaut des lignes
            params.api.onRowHeightChanged();
        });
    }, []);

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}>
            <Head title="Dashboard" />
            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
                            {displaySuccess && (
                                <div className="py-2 px-4 text-white rounded mb-4 bg-green-400">{displaySuccess}</div>
                            )}
                            <div className="ag-theme-alpine" style={{ height:1000, width: '100%' }}>
                                <AgGridReact
                                    rowData={biens}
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
                    <SideBarUser />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
