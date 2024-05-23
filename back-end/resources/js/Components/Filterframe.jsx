import React, {useState} from 'react';

function Filterframe(props) {
    const [showMoreFilters, setShowMoreFilters] = useState(false);

    const toggleFilters = () => {
        setShowMoreFilters(!showMoreFilters);
    };
    return (
        <div className={"filter_frame"}>
            <div className="container mx-auto py-2">
                <div className="flex justify-center mb-4">
                    <button
                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Achat
                    </button>
                    <button
                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Location
                    </button>
                    <button
                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Location
                        vacataire
                    </button>
                </div>
                <div className={"flex justify-center flex-wrap "}>
                    <div className="flex  mb-1">
                        <select
                            className="mr-1 py-2 px border rounded focus:outline-none focus:shadow-outline">
                            <option value="">Type de propriété</option>
                        </select>
                        <select
                            className="mr-1 py-2 px-10 border rounded focus:outline-none focus:shadow-outline">
                            <option value="">Ville</option>
                        </select>
                        <select
                            className="mr-1 py-2 px-10 border rounded focus:outline-none focus:shadow-outline">
                            <option value="">Année de construction</option>
                        </select>
                        <input type="text"
                               className="py-2 px-2 border rounded focus:outline-none focus:shadow-outline"
                               placeholder="Autre filtre..."/>
                        <button
                            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 ml-1 rounded focus:outline-none focus:shadow-outline">Rechercher
                        </button>
                    </div>
                    <div className={"flex justify-center"}>
                        {/* Bouton pour afficher/masquer les filtres supplémentaires */}
                        <button
                            onClick={toggleFilters}
                            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            {showMoreFilters ? "Show more filters" : "Show less filters"}
                        </button>
                    </div>
                    <div
                        className={showMoreFilters ? "flex justify-center flex-wrap animated-filters" : "flex justify-center flex-wrap animated-filters-hide"}>
                        {/* Vos sélecteurs de filtres supplémentaires */}
                        <select
                            className="mr-4 py-2 px-10 border rounded focus:outline-none focus:shadow-outline">
                            <option value="">Prix minimum</option>
                        </select>
                        <select
                            className="mr-4 py-2 px-10 border rounded focus:outline-none focus:shadow-outline">
                            <option value="">Prix Maximum</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Filterframe;
