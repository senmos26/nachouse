import React, { useState, useEffect } from 'react';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { FaFacebookF, FaGoogle, FaApple } from 'react-icons/fa';
import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import ValidationErrors from "@/Components/ValidationErrors";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        firstname: "",
        email: "",
        role: "",
        tel:"",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordFilled, setPasswordFilled] = useState(false);
    const [confirmPasswordFilled, setConfirmPasswordFilled] = useState(false);

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const onHandleChange = (event) => {
        setData(
            event.target.name,
            event.target.type === "checkbox"
                ? event.target.checked
                : event.target.value
        );
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("register"));
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };

    const handlePasswordChange = (event) => {
        setPasswordFilled(event.target.value.length > 0);
    };

    const handleConfirmPasswordChange = (event) => {
        setConfirmPasswordFilled(event.target.value.length > 0);
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="mt-20">
                <form className="max-w-sm mx-auto" onSubmit={submit}>
                    <h1 className="text-[#20334F] font-bold p-4" style={{ fontSize: '30px' }}>Sign up</h1>
                    <ValidationErrors errors={errors} />
                    <div className="flex justify-between mb-5">
                        <input type="text" id="First_name" name='firstname' value={data.firstname} onChange={onHandleChange} className="bg-gray-50 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-1/2 mr-2 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="First name" required />
                        <input type="text" id="last_name" name='name' value={data.name} onChange={onHandleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-1/2 ml-2 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Last name" required />
                    </div>
                    <input type="email" id="email" name='email' value={data.email} onChange={onHandleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Email" required />
                    <input type="tel" id="tel" name='tel' value={data.tel} onChange={onHandleChange} className="mt-4 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Tel" required />

                    <div className="mt-4">
                        <select name="role" id="role" value={data.role} onChange={onHandleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full mt-1 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                            <option value="">Select role</option>
                            <option value="user">Propriétaire</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="mb-5 relative mt-5">
                        <input type={showPassword ? "text" : "password"} id="password" name="password" value={data.password} onChange={(e) => { onHandleChange(e); handlePasswordChange(e); }} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Create a password" required />
                        {passwordFilled && (
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                <button type="button" onClick={togglePasswordVisibility} className="cursor-pointer text-gray-900">
                                    {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="mb-5 relative">
                        <input type={showConfirmPassword ? "text" : "password"} id="password_confirmation" name="password_confirmation" value={data.password_confirmation} onChange={(e) => { onHandleChange(e); handleConfirmPasswordChange(e); }} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Confirm password" required />
                        {confirmPasswordFilled && (
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                <button type="button" onClick={toggleConfirmPasswordVisibility} className="cursor-pointer text-gray-900">
                                    {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                                </button>
                            </div>
                        )}
                    </div>
                    <button type="submit" className="text-white bg-[#20334F] hover:bg-[#1B2A3C] focus:ring-4 focus:outline-none focus:ring-[#20334F]/50 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center dark:focus:ring-[#20334F]/50">Sign up</button>
                    <div className="mt-6 mb-6 relative">
                        <hr className="border-gray-300" />
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-900 dark:bg-gray-700 dark:text-white">Or Register with</div>
                        <div className="flex justify-center space-x-6 mt-6">
                            <FaFacebookF className="cursor-pointer text-blue-600 text-2xl" />
                            <FaGoogle className="cursor-pointer text-red-600 text-2xl" />
                            <FaApple className="cursor-pointer text-gray-900 text-2xl" />
                        </div>
                    </div>
                    <div className="text-center mt-4">
                        <span>Already have an account? </span>
                        <Link href={route("login")} className="text-[#20334F] underline">Log in</Link>
                    </div>
                </form>
            </div>
        </GuestLayout>
    );
}
