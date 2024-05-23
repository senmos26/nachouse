import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AiOutlineShareAlt, AiOutlineHeart } from 'react-icons/ai';
import { MdLocationOn } from 'react-icons/md';
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {Head, router, useForm} from "@inertiajs/react";
import Filterframe from "@/Components/Filterframe";
import Villes from "@/Components/Villes";
import Properties from "@/Components/Properties";

function Details({ bien, options, auth }) {
    const [hasFav, setHasFav] = useState(bien.hasfav);
    const [alertMessage, setAlertMessage] = useState('');




    const toggleFavorite = (id) => {
        try {
            alert(id);
            if (auth.user) {
                alert('hello'+auth.user.id)
                router.post(`/biens/${id}/toggle-favorite`, { user: auth.user });
                setAlertMessage('Ajout aux favoris reussi')

            } else {
                alert("Impossible d'ajouter aux favoris car vous n'êtes pas connectés");
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
            setAlertMessage('Une erreur s\'est produite lors du traitement de votre demande.');
        }
    };


    return (
        <div>
            {!auth.user ?<div> <Navbar /><div className="container mx-auto mt-8 max-w-6xl mb-5">
                    {alertMessage && (
                        <div className="bg-blue-100 border-t border-b border-blue-500 text-blue-700 px-4 py-3" role="alert">
                            <p className="font-bold">{alertMessage}</p>
                        </div>
                    )}
                    <div className="flex justify-between" >
                        <div style={{ width: '60%' }}>
                            <img src={`${bien.url_image}`} alt="Property" style={{ margin: 'auto', display: 'block', width: '100%' }} />
                            <div className="flex justify-between items-center mt-4">
                                <h1 className="text-2xl font-bold" style={{ color: '#20334F' }}>{bien.titre}</h1>
                                <div className="flex space-x-1 mr-3">
                                    <AiOutlineShareAlt className="text-2xl cursor-pointer" />
                                    <AiOutlineHeart className={`text-2xl cursor-pointer ${hasFav ? 'text-red-500' : 'text-gray-500'}`} onClick={() => toggleFavorite(bien.id)} />
                                </div>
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
                                <h2 className="text-lg font-semibold" style={{ color: '#20334F' }}>{bien.description}</h2>
                                <hr className="my-2" />
                                <p className="mt-2 text-gray-600">
                                    {bien.description}
                                </p>
                            </div>
                        </div>
                        <div className="w-1/3 px-4 flex flex-col">
                            <div className="flex-1">
                                <h2 className="text-xl font-bold mb-4" style={{ color: '#20334F' }}>Différentes caractéristiques :</h2>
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
                                                    <td className="px-4 py-2">{bien.nbrsdb}</td>
                                                </tr>
                                            </>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <div>
                                <h2 className="text-xl font-bold mt-4 mb-4" style={{ color: '#20334F' }}>Laisser un message</h2>
                                <form className="space-y-4">
                                    {!auth.user && <input type="text" placeholder="Enter full name" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}
                                    {!auth.user && <input type="email" placeholder="Your email" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}
                                    {!<input type="tel" placeholder="Your phone number" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}
                                    <textarea placeholder="Enter your message here" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" rows="4"></textarea>
                                    <div className="flex items-center">
                                        <input type="checkbox" id="appointment" className="mr-2" />
                                        <label htmlFor="appointment">I wish to schedule an appointment</label>
                                    </div>
                                    <button type="submit" className="w-full bg-[#20334F] hover:bg-[#1B2A3C] text-white py-2 rounded-md">Send your message</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer /></div>
             : <AuthenticatedLayout user={auth.user}>

                <div className="container mx-auto  max-w-7xl mb-5" style={{ marginTop:65,paddingTop:50 }}>
                    {alertMessage && (
                        <div className="bg-blue-100 border-t border-b border-blue-500 text-blue-700 px-4 py-3" role="alert">
                            <p className="font-bold">{alertMessage}</p>
                        </div>
                    )}
                    <div className="flex justify-between" >
                        <div style={{ width: '60%' }}>
                            <img src={`${bien.url_image}`} alt="Property" style={{ margin: 'auto', display: 'block', width: '100%' }} />
                            <div className="flex justify-between items-center mt-4">
                                <h1 className="text-2xl font-bold" style={{ color: '#20334F' }}>{bien.titre}</h1>
                                <div className="flex space-x-1 mr-3">
                                    <AiOutlineShareAlt className="text-2xl cursor-pointer" />
                                    <AiOutlineHeart className={`text-2xl cursor-pointer ${hasFav ? 'text-red-500' : 'text-gray-500'}`} onClick={() => toggleFavorite(bien.id)} />
                                </div>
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
                                <h2 className="text-lg font-semibold" style={{ color: '#20334F' }}>{bien.description}</h2>
                                <hr className="my-2" />
                                <p className="mt-2 text-gray-600">
                                    {bien.description}
                                </p>
                            </div>
                        </div>
                        <div className="w-1/3 px-4 flex flex-col">
                            <div className="flex-1">
                                <h2 className="text-xl font-bold mb-4" style={{ color: '#20334F' }}>Différentes caractéristiques :</h2>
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
                            <div>
                                <h2 className="text-xl font-bold mt-4 mb-4" style={{ color: '#20334F' }}>Laisser un message</h2>
                                <form className="space-y-4">
                                    {!auth.user && <input type="text" placeholder="Enter full name" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}
                                    {!auth.user && <input type="email" placeholder="Your email" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}

                                        {!auth.user && <input type="tel" placeholder="Your phone number" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" />}
                                    <textarea placeholder="Enter your message here" className="block w-full p-2 border border-[#20334F] bg-gray-100 rounded-md" rows="4"></textarea>
                                    <div className="flex items-center">
                                        <input type="checkbox" id="appointment" className="mr-2" />
                                        <label htmlFor="appointment">I wish to schedule an appointment</label>
                                    </div>
                                    <button type="submit" className="w-full bg-[#20334F] hover:bg-[#1B2A3C] text-white py-2 rounded-md">Send your message</button>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
                <Footer />
            </AuthenticatedLayout>}
        </div>


    );
}

export default Details;
