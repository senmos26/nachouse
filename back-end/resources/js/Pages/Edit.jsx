import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import React, {useEffect} from "react";
import { router, useForm } from "@inertiajs/react";
import {
    FaCity,
    FaMapMarkerAlt,
    FaHeading,
    FaFileAlt,
    FaMoneyBillWave,
    FaRulerCombined,
    FaBed,
    FaBath,
    FaCar,
    FaPhone,
} from "react-icons/fa";
import ValidationErrors from "@/Components/ValidationErrors";
import SideBarUser from "@/Components/SideBarUser";



export default function Edit({ auth, types, villes, operations, options,bien }) {
    const { data, setData, errors,post } = useForm({
        type_id: bien.type_id || "",
        etage: bien.etage || "",
        operation_id: bien.operation_id || 1,
        ville_id: bien.ville_id || "",
        adresse: bien.adresse || "",
        titre: bien.titre || "",
        description: bien.description || "",
        prix: bien.prix || "",
        superficie: bien.superficie || "",
        nbrchambres: bien.nbrchambres || "",
        annee_construction: bien.annee_construction || "",
        nbrsallesbain: bien.nbrsallesbain || "",
        nbrgarage: bien.nbrgarage || "",
        src_image: null,
        statut: bien.statut || false,
        options: bien.options.map(option => option.id) || [],
        _method: "put"
    });


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    const handleImageChange = (e) => {
        setData("src_image", e.target.files[0]);
    };

    const handleOptionChange = (e) => {
        const { options } = e.target;
        const selectedOptions = [];
        for (let i = 0; i < options.length; i++) {
            if (options[i].selected) {
                selectedOptions.push(options[i].value);
            }
        }
        setData("options", selectedOptions);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        post('/biens/update/'+bien.id);
        console.log(data);
    };


    const inputClassNames =
        "w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 hover:border-blue-500 transition duration-200";

    return (
        <AuthenticatedLayout user={auth.user}>
            <div
                className=""
                style={{ display: "flex", justifyContent: "center" }}
            >
                <div className="max-w-8xl mx-auto sm:px-6 lg:px-8   ">
                    <div className=" mx-auto mt-10 p-12 bg-white shadow-lg rounded-lg">
                        <h1 className="text-3xl font-bold mb-2 text-center text-gray-800">
                            Veuillez modifier un bien
                        </h1>
                        <p className="mb-2 text-center text-gray-600">
                           
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"

                            encType="multipart/form-data"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Type de bien
                                    </label>
                                    <select
                                        name="type_id"
                                        value={data.type_id}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        required
                                    >
                                        <option value="">
                                            Sélectionnez le type de bien
                                        </option>
                                        {types.map((type) => (
                                            <option
                                                key={type.id}
                                                value={type.id}
                                            >
                                                {type.nom}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.type_id && (
                                        <span className="text-red-600">
                                            {errors.type_id}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Type d'operation
                                    </label>
                                    <select
                                        name="operation_id"
                                        value={data.operation_id}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        required
                                    >
                                        <option value="">
                                            Sélectionnez le type d'opération
                                        </option>
                                        {operations.map((operation) => (
                                            <option
                                                key={operation.id}
                                                value={operation.id}
                                            >
                                                {operation.nom}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.operation_id && (
                                        <span className="text-red-600">
                                            {errors.operation_id}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaCity className="inline-block mr-2" />
                                        Ville - Secteur
                                    </label>
                                    <select
                                        name="ville_id"
                                        value={data.ville_id}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        required
                                    >
                                        <option value="">
                                            Sélectionnez une ville
                                        </option>
                                        {villes.map((ville) => (
                                            <option
                                                key={ville.id}
                                                value={ville.id}
                                            >
                                                {ville.nom}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.ville && (
                                        <span className="text-red-600">
                                            {errors.ville}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaMapMarkerAlt className="inline-block mr-2" />
                                        Adresse du bien
                                    </label>
                                    <input
                                        type="text"
                                        name="adresse"
                                        value={data.adresse}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Adresse du bien"
                                        required
                                    />
                                    {errors.adresse && (
                                        <span className="text-red-600">
                                            {errors.adresse}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaHeading className="inline-block mr-2" />
                                        Titre
                                    </label>
                                    <input
                                        type="text"
                                        name="titre"
                                        value={data.titre}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Titre du bien"
                                        required
                                    />
                                    {errors.titre && (
                                        <span className="text-red-600">
                                            {errors.titre}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaFileAlt className="inline-block mr-2" />
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        value={data.description}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Description du bien"
                                        rows="4"
                                        required
                                    ></textarea>
                                    {errors.description && (
                                        <span className="text-red-600">
                                            {errors.description}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaMoneyBillWave className="inline-block mr-2" />
                                        Prix (MAD)
                                    </label>
                                    <input
                                        type="number"
                                        name="prix"
                                        value={data.prix}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Prix du bien"
                                        required
                                    />
                                    {errors.prix && (
                                        <span className="text-red-600">
                                            {errors.prix}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaRulerCombined className="inline-block mr-2" />
                                        Superficie (m²)
                                    </label>
                                    <input
                                        type="number"
                                        name="superficie"
                                        value={data.superficie}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Surface du bien"
                                        required
                                    />
                                    {errors.superficie && (
                                        <span className="text-red-600">
                                            {errors.superficie}
                                        </span>
                                    )}
                                </div>
                                {data.type_id === 1 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                <FaBed className="inline-block mr-2" />
                                                Étages
                                            </label>
                                            <input
                                                type="number"
                                                name="etage"
                                                value={data.etage}
                                                onChange={handleChange}
                                                className={inputClassNames}
                                                placeholder="Étages"
                                                required
                                            />
                                            {errors.etage && (
                                                <span className="text-red-600">
                                                    {errors.etage}
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                <FaBed className="inline-block mr-2" />
                                                Chambres
                                            </label>
                                            <input
                                                type="number"
                                                name="nbrchambres"
                                                value={data.nbrchambres}
                                                onChange={handleChange}
                                                className={inputClassNames}
                                                placeholder="Nombre de chambres"
                                                required
                                            />
                                            {errors.nbrchambres && (
                                                <span className="text-red-600">
                                                    {errors.nbrchambres}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {data.type_id === 2 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                <FaBed className="inline-block mr-2" />
                                                Chambres
                                            </label>
                                            <input
                                                type="number"
                                                name="nbrchambres"
                                                value={data.nbrchambres}
                                                onChange={handleChange}
                                                className={inputClassNames}
                                                placeholder="Nombre de chambres"
                                                required
                                            />
                                            {errors.nbrchambres && (
                                                <span className="text-red-600">
                                                    {errors.nbrchambres}
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                <FaBath className="inline-block mr-2" />
                                                Salles de bain
                                            </label>
                                            <input
                                                type="number"
                                                name="nbrsallesbain"
                                                value={data.nbrsallesbain}
                                                onChange={handleChange}
                                                className={inputClassNames}
                                                placeholder="Nombre de salles de bain"
                                                required
                                            />
                                            {errors.nbrsallesbain && (
                                                <span className="text-red-600">
                                                    {errors.nbrsallesbain}
                                                </span>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                <FaCar className="inline-block mr-2" />
                                                Garage
                                            </label>
                                            <input
                                                type="number"
                                                name="nbrgarage"
                                                value={data.nbrgarage}
                                                onChange={handleChange}
                                                className={inputClassNames}
                                                placeholder="Nombre de garages"
                                            />
                                            {errors.nbrgarage && (
                                                <span className="text-red-600">
                                                    {errors.nbrgarage}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {data.type_id === 3 && (
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            <FaBed className="inline-block mr-2" />
                                            Étages
                                        </label>
                                        <input
                                            type="number"
                                            name="etage"
                                            value={data.etage}
                                            onChange={handleChange}
                                            className={inputClassNames}
                                            placeholder="Nombre d'Étages"
                                            required
                                        />
                                        {errors.etage && (
                                            <span className="text-red-600">
                                                {errors.etage}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Options
                                    </label>
                                    <select
                                        name="options"
                                        multiple
                                        value={data.options}
                                        onChange={handleOptionChange}
                                        className={inputClassNames}
                                        required
                                    >
                                        {options.map((option) => (
                                            <option
                                                key={option.id}
                                                value={option.id}
                                            >
                                                {option.nom}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.options && (
                                        <span className="text-red-600">
                                            {errors.options}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Image
                                    </label>
                                    <input
                                        type="file"
                                        name="src_image"
                                        onChange={handleImageChange}
                                        className={inputClassNames}
                                        required
                                    />
                                    {errors.src_image && (
                                        <span className="text-red-600">
                                            {errors.src_image}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        <FaBath className="inline-block mr-2" />
                                        Année de construction
                                    </label>
                                    <input
                                        type="date"
                                        name="annee_construction"
                                        value={data.annee_construction}
                                        onChange={handleChange}
                                        className={inputClassNames}
                                        placeholder="Année de construction"
                                        required
                                    />
                                    {errors.annee_construction && (
                                        <span className="text-red-600">
                                            {errors.annee_construction}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        onChange={handleChange}
                                        name="statut"
                                        checked={data.statut}
                                        className="sr-only peer"
                                    />
                                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                    <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                                        Statut du bien
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-300"
                            >
                                Modifier le bien
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
