import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css'; // Core grid CSS
import 'ag-grid-community/styles/ag-theme-quartz.css'; // Quartz theme CSS

const GridComponent = ({ rowData }) => {
    const columnDefs = [
        { headerName: "Titre", field: "titre" },
        { headerName: "Description", field: "description" },
        { headerName: "Adresse", field: "adresse" },
        { headerName: "Superficie", field: "superficie" },
        { headerName: "Prix", field: "prix" },
        { headerName: "Statut", field: "statut" },
    ];

    return (
        <div className="ag-theme-quartz" style={{ height: 400, width: '100%' }}>
            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={{ sortable: true, filter: true, flex: 1 }}
            />
        </div>
    );
};

export default GridComponent;
