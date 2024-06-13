import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {AiOutlineHeart, AiOutlineShareAlt} from 'react-icons/ai';
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { Head, useForm, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

function DetailPub({ bien, options ,auth}) {
    const { data, setData, errors, post } = useForm({
        _method: "put"
    });

    const [showModal, setShowModal] = useState(false);
    const [isValidation, setIsValidation] = useState(bien.validation);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isValidation) {
            post(`/publications/${bien.pubid}/devalidate`, {
                onSuccess: () => {
                    setIsValidation(false);
                    setShowModal(false);
                },
            });
        }
    };

    function sendRequest() {
        post(`/publications/${bien.pubid}/validate`, {
            onSuccess: () => {
                setIsValidation(true);
                setShowModal(false);
            },
        });
    }

    const toggleValidation = () => {
        if (isValidation) {
            setShowModal(true);
        }
    };

    useEffect(() => {
        setIsValidation(bien.validation);
    }, [bien]);

    return (
        <div>
            {!auth.user ?<div> <Navbar />
                    <div className="container mx-auto mt-8 max-w-6xl mb-5">
                        <div className="flex justify-between">
                            <div style={{ width: '60%' }}>
                                <img src={`${bien.url_image}`} alt="Property" style={{ margin: 'auto', display: 'block', width: '100%' }} />
                                <div className="flex justify-between items-center mt-4">
                                    <h1 className="text-2xl font-bold" style={{ color: '#20334F' }}>{bien.titre}</h1>
                                </div>
                                {bien.statut ? <div className="flex justify-end">
                                    <div className="mt-2 bg-[#20334F] text-white py-2 px-6 rounded-md">Indisponible</div>
                                </div> : ""}
                                <div className="flex justify-start items-center mt-4">
                                    {options.map((option) => (
                                        <div key={option.id} className="border border-[#20334F] text-[#20334F] bg-white me-2 py-1 px-3 rounded-md" style={{ borderRadius: '8px' }}>{option.nom}</div>
                                    ))}
                                </div>
                                <div className="text-left mt-4 mb-6">
                                    <h2 className="text-lg font-semibold" style={{ color: '#20334F' }}>Description :</h2>
                                    <hr className="my-2" />
                                    <p className="mt-2 text-gray-600">
                                        {bien.description}
                                    </p>
                                </div>
                            </div>
                            <div className="w-1/3 px-4 flex flex-col">
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold mb-4" style={{ color: '#20334F' }}>Caractéristiques :</h2>
                                    <table className="table-auto w-full">
                                        <tbody>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Adresse</strong></td>
                                            <td className="px-4 py-2">{bien.adresse}</td>
                                        </tr>
                                        <tr className="bg-gray-100">
                                            <td className="px-4 py-2"><strong>Ville</strong></td>
                                            <td className="px-4 py-2">{bien.villes}</td>
                                        </tr>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Superficie</strong></td>
                                            <td className="px-4 py-2">{bien.superficie}</td>
                                        </tr>
                                        <tr className="bg-gray-100">
                                            <td className="px-4 py-2"><strong>Prix</strong></td>
                                            <td className="px-4 py-2">{bien.prix} MAD</td>
                                        </tr>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Année de construction</strong></td>
                                            <td className="px-4 py-2">{bien.annee_construction}</td>
                                        </tr>
                                        {bien.type_id === 1 && (
                                            // Appartement
                                            <>
                                                <tr className="bg-gray-200">
                                                    <td className="px-4 py-2"><strong>Étage</strong></td>
                                                    <td className="px-4 py-2">{bien.etage}</td>
                                                </tr>
                                                <tr className="bg-gray-100">
                                                    <td className="px-4 py-2"><strong>Nombre de chambres</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrchambres}</td>
                                                </tr>
                                            </>
                                        )}
                                        {bien.type_id === 2 && (
                                            // Maison
                                            <>
                                                <tr className="bg-gray-200">
                                                    <td className="px-4 py-2"><strong>Nombre de chambres</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrchambres}</td>
                                                </tr>
                                                <tr className="bg-gray-100">
                                                    <td className="px-4 py-2"><strong>Nombre de salles de bain</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrsallesbain}</td>
                                                </tr>
                                            </>
                                        )}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="mt-5">
                                    {!isValidation && (
                                        <button onClick={sendRequest} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:bg-blue-600">
                                            Valider
                                        </button>
                                    )}
                                    {
                                        isValidation && (
                                            <button onClick={toggleValidation}
                                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:bg-blue-600">
                                                Dévalider
                                            </button>
                                        )
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                    <Footer />
                    {/* Modal */}
                    {showModal && (
                        <div className="fixed z-10 inset-0 overflow-y-auto">
                            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                                <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                                    <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                                </div>
                                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full" role="dialog" aria-modal="true" aria-labelledby="modal-headline">
                                    <form onSubmit={handleSubmit}>
                                        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                            <div className="sm:flex sm:items-start">
                                                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                                    <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-headline">
                                                        Dévalider la publication :
                                                    </h3>
                                                    <div className="mt-2">
                                                <textarea
                                                    onChange={(e) => setData('raison_devalidation', e.target.value)}
                                                    placeholder={"Raison de dévalidation"}
                                                    className="resize-none border rounded-md w-full px-3 py-2 focus:outline-none focus:ring focus:border-blue-300" style={{width:425}}
                                                    rows="10"
                                                ></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                            <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm">
                                                {'Dévalider'}
                                            </button>
                                            <button
                                                onClick={() => setShowModal(false)} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                                Annuler
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}</div>
                : <AuthenticatedLayout user={auth.user}>
                    <div className="container mx-auto mt-8 max-w-6xl mb-5">
                        <div className="flex justify-between">
                            <div style={{ width: '60%' }}>
                                <img src={`${bien.url_image}`} alt="Property" style={{ margin: 'auto', display: 'block', width: '100%' }} />
                                <div className="flex justify-between items-center mt-4">
                                    <h1 className="text-2xl font-bold" style={{ color: '#20334F' }}>{bien.titre}</h1>
                                </div>
                                {bien.statut ? <div className="flex justify-end">
                                    <div className="mt-2 bg-[#20334F] text-white py-2 px-6 rounded-md">Indisponible</div>
                                </div> : ""}
                                <div className="flex justify-start items-center mt-4">
                                    {options.map((option) => (
                                        <div key={option.id} className="border border-[#20334F] text-[#20334F] bg-white me-2 py-1 px-3 rounded-md" style={{ borderRadius: '8px' }}>{option.nom}</div>
                                    ))}
                                </div>
                                <div className="text-left mt-4 mb-6">
                                    <h2 className="text-lg font-semibold" style={{ color: '#20334F' }}>Description :</h2>
                                    <hr className="my-2" />
                                    <p className="mt-2 text-gray-600">
                                        {bien.description}
                                    </p>
                                </div>
                            </div>
                            <div className="w-1/3 px-4 flex flex-col">
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold mb-4" style={{ color: '#20334F' }}>Caractéristiques :</h2>
                                    <table className="table-auto w-full">
                                        <tbody>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Adresse</strong></td>
                                            <td className="px-4 py-2">{bien.adresse}</td>
                                        </tr>
                                        <tr className="bg-gray-100">
                                            <td className="px-4 py-2"><strong>Ville</strong></td>
                                            <td className="px-4 py-2">{bien.villes}</td>
                                        </tr>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Superficie</strong></td>
                                            <td className="px-4 py-2">{bien.superficie}</td>
                                        </tr>
                                        <tr className="bg-gray-100">
                                            <td className="px-4 py-2"><strong>Prix</strong></td>
                                            <td className="px-4 py-2">{bien.prix} MAD</td>
                                        </tr>
                                        <tr className="bg-gray-200">
                                            <td className="px-4 py-2"><strong>Année de construction</strong></td>
                                            <td className="px-4 py-2">{bien.annee_construction}</td>
                                        </tr>
                                        {bien.type_id === 1 && (
                                            // Appartement
                                            <>
                                                <tr className="bg-gray-200">
                                                    <td className="px-4 py-2"><strong>Étage</strong></td>
                                                    <td className="px-4 py-2">{bien.etage}</td>
                                                </tr>
                                                <tr className="bg-gray-100">
                                                    <td className="px-4 py-2"><strong>Nombre de chambres</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrchambres}</td>
                                                </tr>
                                            </>
                                        )}
                                        {bien.type_id === 2 && (
                                            // Maison
                                            <>
                                                <tr className="bg-gray-200">
                                                    <td className="px-4 py-2"><strong>Nombre de chambres</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrchambres}</td>
                                                </tr>
                                                <tr className="bg-gray-100">
                                                    <td className="px-4 py-2"><strong>Nombre de salles de bain</strong></td>
                                                    <td className="px-4 py-2">{bien.nbrsallesbain}</td>
                                                </tr>
                                            </>
                                        )}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="mt-5">
                                    {!isValidation && (
                                        <button onClick={sendRequest} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:bg-blue-600">
                                            Valider
                                        </button>
                                    )}
                                    {
                                        isValidation && (
                                            <button onClick={toggleValidation}
                                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:bg-blue-600">
                                                Dévalider
                                            </button>
                                        )
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                    <Footer />
                    {/* Modal */}
                    {showModal && (
                        <div className="fixed z-10 inset-0 overflow-y-auto">
                            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                                <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                                    <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                                </div>
                                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full" role="dialog" aria-modal="true" aria-labelledby="modal-headline">
                                    <form onSubmit={handleSubmit}>
                                        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                            <div className="sm:flex sm:items-start">
                                                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                                    <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-headline">
                                                        Dévalider la publication :
                                                    </h3>
                                                    <div className="mt-2">
                                                <textarea
                                                    onChange={(e) => setData('raison_devalidation', e.target.value)}
                                                    placeholder={"Raison de dévalidation"}
                                                    className="resize-none border rounded-md w-full px-3 py-2 focus:outline-none focus:ring focus:border-blue-300" style={{width:425}}
                                                    rows="10"
                                                ></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                            <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm">
                                                {'Dévalider'}
                                            </button>
                                            <button
                                                onClick={() => setShowModal(false)} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                                Annuler
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}


                </AuthenticatedLayout>}
            <Navbar />

        </div>
    );
}

export default DetailPub;
