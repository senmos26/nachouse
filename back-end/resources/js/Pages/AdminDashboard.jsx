import SideBar from "@/Components/SideBar";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faHome, faBuilding, faWarehouse, faTree, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import NavLink from "@/Components/NavLink";

export default function AdminDashboard({ auth, stats }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-5">
                <div className=" mx-auto sm:px-6 lg:px-8 ">
                    <div className=" overflow-hidden shadow-sm sm:rounded-lg ">
                        <div className="p-4 sm:ml-64 bg-white ">
                            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                                <div className="bg-blue-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faUsers} className="text-3xl text-blue-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Users</h2>
                                    <p className="text-5xl mt-2">{stats.totalUsers}</p>
                                </div>
                                <div className="bg-green-100 p-6 rounded-lg shadow-md " >
                                    <FontAwesomeIcon icon={faHome} className="text-3xl text-green-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Maisons</h2>
                                    <p className="text-5xl mt-2">{stats.totalMaisons}</p>
                                </div>
                                <div className="bg-yellow-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faBuilding} className="text-3xl text-yellow-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Appartements</h2>
                                    <p className="text-5xl mt-2">{stats.totalAppartements}</p>
                                </div>
                                <div className="bg-pink-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faWarehouse} className="text-3xl text-pink-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Studios</h2>
                                    <p className="text-5xl mt-2">{stats.totalStudios}</p>
                                </div>
                                <div className="bg-purple-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faTree} className="text-3xl text-purple-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Terrains</h2>
                                    <p className="text-5xl mt-2">{stats.totalTerrains}</p>
                                </div>
                                <div className="bg-red-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faEnvelope} className="text-3xl text-red-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Messages</h2>
                                    <p className="text-5xl mt-2">{stats.totalMessages}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <SideBar />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
