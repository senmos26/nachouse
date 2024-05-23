import React from 'react';
import Cardshop from "@/Components/Cardshop";
import { Link } from "@inertiajs/react";
import {InertiaLink} from "@inertiajs/inertia-react";

function Properties({ biens }) {
    return (
        <div className="properties grid grid-cols-3 gap-4">
            {biens ? (
                biens.map((bien) => (
                    <InertiaLink key={bien.id} href={route('biens.show',bien.id)}>
                        <Cardshop bien={bien} />
                    </InertiaLink>
                ))
            ) : (
                <p>Chargement des biens...</p>
            )}
        </div>
    );
}

export default Properties;
