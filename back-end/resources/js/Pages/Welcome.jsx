import React, { useState } from 'react';
import '../../css/Home.css';
import '../../css/properties.css';
import '../../css/animations.css';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Properties from "@/Components/Properties";
import Footer from "@/Components/Footer";
import Villes from "@/Components/Villes";
import Navbar from "@/Components/Navbar"; // Ajout du composant Navbar
import { Head } from "@inertiajs/react";
import Filterframe from "@/Components/Filterframe";
import biens from "@/Pages/Biens";
import {InertiaLink} from "@inertiajs/inertia-react";
import FilterForm from "@/Pages/FilterForm";
import Operations from "@/Components/Operations";
import OperationImage from "@/Components/Operations";

function Welcome({ biens, types, villes, operations, auth }) {
    const [filteredBiens, setFilteredBiens] = useState(biens);


        return (
<>

    <AuthenticatedLayout user={auth.user}>
        <Head title="Dashboard"/>
        <div className={"filter_section"}>
            <div className={"filter_frame"}>
                <FilterForm
                    types={types}
                    villes={villes}
                    operations={operations}
                    setBiens={setFilteredBiens}
                />
            </div>
        </div>
        <div>
            <div className="operations_container">
                <h1 className={"emplacements_text font-bold text-lg para"}>Les différentes opérations</h1>
                <Operations/>
            </div>
        </div>

        <div className={"villes_container"}>
            <h1 className={"emplacements_text font-bold text-lg para"}>Emplacements populaires</h1>
            <Villes/>
        </div>
        <div className={"affichage_biens"}>
            <h1 className={"emplacements_text font-bold text-lg para"}>Explorez les biens</h1>
            <div className={""}>
                <Properties biens={filteredBiens}/>
            </div>
        </div>
        <div className={"center"}>
            <InertiaLink href={'/biens'} className="bg-custom  text-white font-bold py-2 px-4 rounded w-80">
                Voir plus
            </InertiaLink>
        </div>

    </AuthenticatedLayout>
    <Footer/>
</>     );

}

export default Welcome;
