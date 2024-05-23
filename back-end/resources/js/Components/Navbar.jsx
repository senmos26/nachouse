import React from "react";
import { Link, router } from "@inertiajs/react";
import NavLink from "./NavLink";

function Navbar(props) {
    return (
        <nav className="bg-white border-gray-200 dark:bg-gray-900 shadow-lg ">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a
                    href="/biens"
                    className="flex items-center space-x-3 rtl:space-x-reverse"
                >
                    <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                        Nachouse
                    </span>
                </a>
                <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <button
                        type="button"
                        className="flex text-sm bg-gray-800 rounded-full md:me-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                        id="user-menu-button"
                        aria-expanded="false"
                        data-dropdown-toggle="user-dropdown"
                        data-dropdown-placement="bottom"
                    >
                        <span className="sr-only">Open user menu</span>
                    </button>
                    {/* Dropdown menu */}
                    <div
                        className="z-50 hidden my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                        id="user-dropdown"
                    >
                        <div className="px-4 py-3">
                            <span className="block text-sm text-gray-900 dark:text-white">
                                Bonnie Green
                            </span>
                            <span className="block text-sm text-gray-500 truncate dark:text-gray-400">
                                name@flowbite.com
                            </span>
                        </div>
                        <div className="flex items-center space-x-8">
                            <a
                                href="/biens"
                                className="flex items-center space-x-3 rtl:space-x-reverse"
                            >
                                <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                                    NACHOUSE
                                </span>
                            </a>
                            <NavLink
                                href={route("dashboard")}
                                active={route().current("dashboard")}
                            >
                                Dashboard
                            </NavLink>

                            <NavLink
                                href="#"
                                className="block py-2 px-3 text-gray-900 text-sm rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 dark:hover:bg-gray-700 dark:text-white dark:hover:text-white"
                            >
                                Home
                            </NavLink>
                            <NavLink
                                href="#"
                                className="block py-2 px-3 text-gray-900 text-sm rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 dark:hover:bg-gray-700 dark:text-white dark:hover:text-white"
                            >
                                About
                            </NavLink>
                            <NavLink
                                href="#"
                                className="block py-2 px-3 text-gray-900 text-sm rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 dark:hover:bg-gray-700 dark:text-white dark:hover:text-white"
                            >
                                Services
                            </NavLink>
                            <NavLink
                                href="#"
                                className="block py-2 px-3 text-gray-900 text-sm rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 dark:hover:bg-gray-700 dark:text-white dark:hover:text-white"
                            >
                                Contact
                            </NavLink>
                        </div>
                    </div>
                    <div className="hidden sm:flex sm:items-center sm:ms-6">
                        <div className="flex items-center space-x-4">
                            <>
                                <NavLink
                                    href="/biens/create"
                                    className="text-white bg-[#20334F] hover:bg-[#1B2A3C] rounded-lg text-sm px-4 py-2"
                                >
                                    Mettre en ligne un bien
                                </NavLink>

                                <NavLink
                                    href="/register"
                                    className=" bg-white rounded-lg text-sm text-blue-950 px-4 py-2 border border-[#20334F]"
                                >
                                    S'inscrire
                                </NavLink>
                            </>
                        </div>
                    </div>
                </div>
                <div
                    className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
                    id="navbar-user"
                >
                    <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                        <li>
                            <a
                                href="#"
                                className="block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500"
                                aria-current="page"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                            >
                                Services
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                            >
                                Pricing
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
