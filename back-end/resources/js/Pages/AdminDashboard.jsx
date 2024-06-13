import React, { useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import Chart from 'chart.js/auto';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faHome, faBuilding, faWarehouse, faTree, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import SideBar from '@/Components/SideBar';
import dayjs from 'dayjs';

export default function AdminDashboard({ auth, stats, biensByMonth }) {
    const chartRef = useRef(null);

    useEffect(() => {
        if (chartRef.current) {
            const labels = Array.from({ length: 12 }, (_, i) => dayjs().month(i).format('MMMM'));
            const maisonsData = Array(12).fill(0);
            const appartementsData = Array(12).fill(0);
            const studiosData = Array(12).fill(0);
            const terrainsData = Array(12).fill(0);

            biensByMonth.forEach(bien => {
                const monthIndex = bien.month - 1;
                if (bien.type_id === 2) maisonsData[monthIndex] = bien.count;
                if (bien.type_id === 1) appartementsData[monthIndex] = bien.count;
                if (bien.type_id === 3) studiosData[monthIndex] = bien.count;
                if (bien.type_id === 4) terrainsData[monthIndex] = bien.count;
            });

            new Chart(chartRef.current, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Maisons',
                            data: maisonsData,
                            backgroundColor: 'rgb(75, 192, 192)',
                        },
                        {
                            label: 'Appartements',
                            data: appartementsData,
                            backgroundColor: 'rgb(255, 99, 132)',
                        },
                        {
                            label: 'Studios',
                            data: studiosData,
                            backgroundColor: 'rgb(54, 162, 235)',
                        },
                        {
                            label: 'Terrains',
                            data: terrainsData,
                            backgroundColor: 'rgb(153, 102, 255)',
                        },
                    ],
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'Statistiques des biens par mois'
                        }
                    }
                }
            });
        }
    }, [biensByMonth]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-5">
                <div className="mx-auto sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-4 sm:ml-64 bg-white">
                            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-blue-100 p-6 rounded-lg shadow-md">
                                    <FontAwesomeIcon icon={faUsers} className="text-3xl text-blue-600" />
                                    <h2 className="text-xl font-semibold mt-4">Total Users</h2>
                                    <p className="text-5xl mt-2">{stats.totalUsers}</p>
                                </div>
                                <div className="bg-green-100 p-6 rounded-lg shadow-md">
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
                            <div className="mt-6">
                                <canvas ref={chartRef} className="chart" />
                            </div>
                        </div>
                    </div>
                    <SideBar />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
