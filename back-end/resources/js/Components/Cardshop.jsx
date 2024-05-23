// Cardshop.jsx
// Cardshop.jsx
// Cardshop.jsx
import {AiOutlineHeart} from "react-icons/ai";
import axios from "axios";
import {useState} from "react";

export default function Cardshop({ bien }) {
    const [hasFav, setHasFav] = useState(bien.hasfav);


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
        <div className="max-w-xs rounded-xl overflow-hidden shadow-lg w-100 cursor-pointer property" onClick={() => console.log('hello')}>
            <div className="relative">
                <img
                    className="w-full"
                    src={`${bien.url_image}`}  // Assurez-vous de récupérer l'URL de l'image depuis votre base de données
                    alt={bien.titre} // Utilisez le titre du bien comme alternative à l'image
                />

                {bien.statut === 1 && ( // Vérifiez le statut du bien pour afficher la bannière de vente
                    <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded-md">
                        Indisponible
                    </div>
                )}
                {bien.type && (<div className="absolute top-2 start-0 bg-custom text-white mx-2 px-2 py-1 rounded-md">
                    {bien.type.nom}
                </div>)}
            </div>
            <div className="px-6 py-4 flex flex-col gap-2">
                <div className="font-bold text-xl mb-2 text-custom h-8 overflow-hidden">
                    {bien.titre}
                </div>
                <div className="flex items-center text-sm h-5 overflow-hidden">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-4 h-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                    </svg>
                    <p className="font-bold h-full overflow-hidden">{bien.villes}ytui</p>
                </div>
                <div className="font-bold text-lg mb-2">

                    <p className="font-bold text" style={{
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis'
                    }}>{bien.description}</p>
                    <p className="font-bold text-custom text">{bien.prix} mad</p>
                </div>
                <hr className="my-2 border-gray-300"/>
                <div className="flex items-center justify-between">
                    <div className="flex gap-1 items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20"
                             fill="currentColor">
                            <path fillRule="evenodd" d="M10 18l-7-7 7-7s7 5 7 7-7 7-7 7z" clipRule="evenodd"/>
                        </svg>
                        <p className="text-gray-500 text-sm">{bien.superficie} m²</p>
                    </div>
                    <div className="flex gap-1 items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20"
                             fill="currentColor">
                            <path fillRule="evenodd"
                                  d="M14.25 5h-4.5c-.69 0-1.25.56-1.25 1.25V7h6.25V6.25C15.5 5.56 14.94 5 14.25 5zM4 8c0-.69.56-1.25 1.25-1.25h9.5c.69 0 1.25.56 1.25 1.25v7.5c0 .69-.56 1.25-1.25 1.25h-9.5C4.56 16.5 4 15.94 4 15.25V8zm9.25 7.75c0 .138-.112.25-.25.25h-3.5a.25.25 0 0 1-.25-.25v-3.5c0-.138.112-.25.25-.25h3.5c.138 0 .25.112.25.25v3.5z"
                                  clipRule="evenodd"/>
                        </svg>
                        <p className="text-gray-500 text-sm">{bien.adresse}</p>
                    </div>
                </div>
                <div className="inline-block text-white font-bold text-xs p-1 rounded-md bg-clip-text">
                    <span className="bg-custom-900 p-1 rounded-md"></span> {/* Assurez-vous d'afficher le bon type de bien */}
                </div>
                <div className="flex justify-between items-center">
                    <button className="bg-custom hover:bg-custom-700 text-white font-bold py-2 px-4 rounded">
                        More
                    </button>
                    <div className="flex gap-2">
                        <a href="#" className="text-gray-500 hover:text-gray-900">
                            <button className="text-gray-500 hover:text-gray-900" onClick={toggleFavorite}>
                                <AiOutlineHeart
                                    className={`text-2xl cursor-pointer ${hasFav ? 'text-red-500' : 'text-gray-500'}`}/>
                            </button>

                        </a>
                        <a href="#" className="text-gray-500 hover:text-gray-900">
                            <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd"
                                      d="M13.803 5.33333C13.803 3.49238 15.3022 2 17.1515 2C19.0008 2 20.5 3.49238 20.5 5.33333C20.5 7.17428 19.0008 8.66667 17.1515 8.66667C16.2177 8.66667 15.3738 8.28596 14.7671 7.67347L10.1317 10.8295C10.1745 11.0425 10.197 11.2625 10.197 11.4872C10.197 11.9322 10.109 12.3576 9.94959 12.7464L15.0323 16.0858C15.6092 15.6161 16.3473 15.3333 17.1515 15.3333C19.0008 15.3333 20.5 16.8257 20.5 18.6667C20.5 20.5076 19.0008 22 17.1515 22C15.3022 22 13.803 20.5076 13.803 18.6667C13.803 18.1845 13.9062 17.7255 14.0917 17.3111L9.05007 13.9987C8.46196 14.5098 7.6916 14.8205 6.84848 14.8205C4.99917 14.8205 3.5 13.3281 3.5 11.4872C3.5 9.64623 4.99917 8.15385 6.84848 8.15385C7.9119 8.15385 8.85853 8.64725 9.47145 9.41518L13.9639 6.35642C13.8594 6.03359 13.803 5.6896 13.803 5.33333Z"
                                      fill="#1C274C"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

