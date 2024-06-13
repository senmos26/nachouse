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
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {Head} from "@inertiajs/react";
import Operations from "@/Components/Operations";

function Home({ biens, types, villes, operations,auth }) {
    const [filteredBiens, setFilteredBiens] = useState(biens);

    return (
        <div>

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
                        <Operations/>
                    </div>
                </div>

                <div className={"villes_container"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Emplacements populaires</h1>
                    <Villes/>
                </div>
                <div className={"affichage_biens"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Explorez les biens</h1>
                    <div className={""}>
                        <Properties biens={filteredBiens}/>
                    </div>
                </div>
                <div className={"center"}>
                    <InertiaLink href={'/biens'} className="bg-custom  text-white font-bold py-2 px-4 rounded w-80">
                        Voir plus
                    </InertiaLink>
                </div>
                <Footer/>
            </AuthenticatedLayout>
        </div>
    );
}

export default Home;
