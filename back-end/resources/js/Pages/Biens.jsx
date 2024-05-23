import React, { useState } from 'react';
import axios from 'axios';
import '../../css/Home.css';
import '../../css/properties.css';
import '../../css/animations.css';
import Navbar from "@/Components/Navbar";
import Properties from "@/Components/Properties";
import Footer from "@/Components/Footer";
import Villes from "@/Components/Villes";
import NavLink from "@/Components/NavLink";
import { Link } from 'react-router-dom';
import { InertiaLink } from '@inertiajs/inertia-react';
import FilterForm from "@/Pages/FilterForm";
import Pagination from "@/Components/Pagination";
import {Head} from "@inertiajs/react";
import Filterframe from "@/Components/Filterframe";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

function Biens({ biens, types, villes, operations ,auth}) {
    const [filteredBiens, setFilteredBiens] = useState(biens); // État pour stocker les biens filtrés


    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard"/>

            {!auth &&
                <Navbar auth={auth}/>}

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


            <div className={"affichage_biens"}>
                <h1 className={"emplacements_text font-bold text-lg"}>Explorez les biens</h1>
                <div className={""}>
                    <Properties biens={filteredBiens}/> {/* Utiliser les biens filtrés */}
                </div>
                <div className={"center"}>

                </div>
            </div>
            <div className={"center"}>
                <InertiaLink href={'/biens'} className="bg-custom  text-white font-bold py-2 px-4 rounded w-80">
                    Voir plus
                </InertiaLink>
            </div>
            <Footer/>


        </AuthenticatedLayout>

    );
}

export default Biens;
