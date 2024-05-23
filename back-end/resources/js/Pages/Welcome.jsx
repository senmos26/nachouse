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

function Welcome({ biens, types, villes, operations, auth }) {
    const [filteredBiens, setFilteredBiens] = useState(biens);

    if (!auth.user) {
        return (
            <div>
                <Navbar />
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
                    <div className={"operation_pictures"}>
                        <img src={"../images/operations/image1.jpg"} alt={"image_op1"} className={"child1"} width={400} />
                        <img src={"../images/operations/image2.jpg"} alt={"image_op2"} className={"child2"} width={400} />
                        <img src={"../images/operations/image3.jpg"} alt={"image_op3"} className={"child3"} width={400} />
                    </div>
                </div>
                <div className={"villes_container"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Emplacements populaires</h1>
                    <Villes />
                </div>
                <div className={"affichage_biens"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Explorez les biens</h1>
                    <div className={""}>
                        <Properties biens={filteredBiens} />
                    </div>
                </div>
                <div className={"center"}>
                    <InertiaLink href={'/biens'} className="bg-custom  text-white font-bold py-2 px-4 rounded w-80">
                        Voir plus
                    </InertiaLink>
                </div>
                <Footer />
            </div>
        );
    } else {
        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="Dashboard" />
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
                    <div className={"operation_pictures"}>
                        <img src={"../images/operations/image1.jpg"} alt={"image_op1"} className={"child1"} width={400} />
                        <img src={"../images/operations/image2.jpg"} alt={"image_op2"} className={"child2"} width={400} />
                        <img src={"../images/operations/image3.jpg"} alt={"image_op3"} className={"child3"} width={400} />
                    </div>
                </div>
                <div className={"villes_container"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Emplacements populaires</h1>
                    <Villes />
                </div>
                <div className={"affichage_biens"}>
                    <h1 className={"emplacements_text font-bold text-lg"}>Explorez les biens</h1>
                    <div className={""}>
                        <Properties biens={filteredBiens} />
                    </div>
                </div>
                <div className={"center"}>
                    <InertiaLink href={'/biens'} className="bg-custom  text-white font-bold py-2 px-4 rounded w-80">
                        Voir plus
                    </InertiaLink>
                </div>
                <Footer />
            </AuthenticatedLayout>
        );
    }
}

export default Welcome;
