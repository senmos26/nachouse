import React, { useState } from 'react';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink'; // Import du composant NavLink
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';

export default function Authenticated({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [user1, setUser] = useState(user);

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className=" bg-gray-50 fixed w-full z-20 top-0  dark:bg-gray-800 dark:border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-8">
                            <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                                <span className="self-center text-2xl font-semibold text-blue-700" style={{ color: 'rgba(22, 63, 86, 1)' }}>NACHOUSE</span>
                            </a>
                            <div className="hidden sm:flex space-x-4">
                                <div className='mt-1'>
                                    {user1 ? (
                                        <NavLink active={user1.role === "user"?route().current("userDashboard"):route().current("adminDashboard") } className='mr-4' href={user1.role === "user" ? "/userDashboard" : "/adminDashboard"}> {/* Utilisation du composant NavLink avec la prop active */}
                                            Dashboard
                                        </NavLink>
                                    ) : (
                                        <NavLink href={""} className='mr-4'>
                                            Dashboard
                                        </NavLink>
                                    )}
                                    <NavLink href="/" active={route().current("home") } className='mr-4'>
                                        Accueil
                                    </NavLink>
                                    <NavLink href="/biens" active={route().current("biens") } className='mr-4'>
                                        Les biens
                                    </NavLink>
                                    <NavLink href="#" >
                                        Contact
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <NavLink href="/biens/create" className="text-white bg-[#20334F] rounded-lg text-sm px-4 py-1 hover:text-white" style={{ backgroundColor: 'rgba(22, 63, 86, 1)' }}>
                                Mettre en ligne un bien
                            </NavLink>
                            {!user ? (
                                <>
                                    <a href="/login">
                                        <button
                                            type="button"
                                            className="text-[#20334F] bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-[#20334F]/50 font-medium rounded-lg text-sm px-4 py-2 border border-[#20334F]"
                                        >
                                            Se connecter
                                        </button>
                                    </a>
                                </>
                            ) : (
                                <div className="relative">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <span className="inline-flex rounded-md">
                                                <button
                                                    type="button"
                                                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                                                >
                                                    {user.name}
                                                    <svg
                                                        className="ml-2 -mr-0.5 h-4 w-4"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 011.414 1.414l-4 4a 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                </button>
                                            </span>
                                        </Dropdown.Trigger>
                                        <Dropdown.Content>
                                            <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                            <Dropdown.Link href={route('logout')} method="post" as="button">
                                                Log Out
                                            </Dropdown.Link>
                                        </Dropdown.Content>
                                    </Dropdown>
                                </div>
                            )}
                            <button onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)} className="sm:hidden p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500">
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path
                                        className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                <div className={`${showingNavigationDropdown ? 'block' : 'hidden'} sm:hidden`}>
                    <div className="pt-2 pb-3 space-y-1">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')}>
                            Dashboard
                        </ResponsiveNavLink>
                    </div>
                    <div className="pt-4 pb-1 border-t border-gray-200 dark:border-gray-700">
                        <div className="px-4">
                            {user && (
                                <div>
                                    <div className="font-medium text-base text-gray-800 dark:text-gray-200">{user.name}</div>
                                    <div className="font-medium text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                                </div>
                            )}
                        </div>
                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>Profile</ResponsiveNavLink>
                            <ResponsiveNavLink method="post" href={route('logout')} as="button">Log Out</ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>
            {header && (
                <header className="bg-white shadow dark:bg-gray-800">
                    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">{header}</div>
                </header>
            )}
            <main>{children}</main>
        </div>
    );
}
