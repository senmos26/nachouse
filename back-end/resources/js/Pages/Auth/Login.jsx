import React, { useState, useEffect } from 'react';
import { AiFillEye, AiFillEyeInvisible, AiFillStar } from 'react-icons/ai';
import { FaFacebookF, FaGoogle, FaApple } from 'react-icons/fa';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [passwordFilled, setPasswordFilled] = useState(false);

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handlePasswordChange = (event) => {
        setPasswordFilled(event.target.value.length > 0);
        setData('password', event.target.value);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

            <form onSubmit={submit} className="max-w-sm mx-auto mt-20">
                <div className="flex justify-between items-center">
                    <h1 className="text-[#20334F] font-bold p-4" style={{ fontSize: '30px' }}>Log in</h1>
                    <AiFillStar className="text-black text-3xl"/> {/* Black star icon at the top right */}
                </div>

                <div className="mb-5">
                    <InputLabel htmlFor="email" value="Email" className="block text-[#20334F] mb-2 text-sm font-medium" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="name@gmail.com"
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mb-5 relative">
                    <InputLabel htmlFor="password" value="Create a password" className="block text-[#20334F] mb-2 text-sm font-medium" />
                    <TextInput
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={data.password}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10"
                        autoComplete="current-password"
                        onChange={handlePasswordChange}
                        placeholder="must be 8 characters"
                        required
                    />
                    {passwordFilled && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                            <button type="button" onClick={togglePasswordVisibility} className="cursor-pointer text-gray-900">
                                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                            </button>
                        </div>
                    )}
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="block text-sm text-[#20334F] mt-2"
                        >
                            Forgot your password?
                        </Link>
                    )}
                </div>

                <div className="block mt-4">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="ms-2 text-sm text-gray-600">Remember me</span>
                    </label>
                </div>

                <button type="submit" className="text-white bg-[#20334F] hover:bg-[#1B2A3C] focus:ring-4 focus:outline-none focus:ring-[#20334F]/50 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center mt-4">
                    Log in
                </button>

                <div className="mt-6 mb-6 relative">
                    <hr className="border-gray-300" />
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-900">Or Register with</div>
                    <div className="flex justify-center space-x-6 mt-6">
                        <FaFacebookF className="cursor-pointer text-blue-600 text-2xl" />
                        <FaGoogle className="cursor-pointer text-red-600 text-2xl" />
                        <FaApple className="cursor-pointer text-gray-900 text-2xl" />
                    </div>
                </div>

                <div className="text-center mt-4">
                    <span>Don't have an account? </span>
                    <Link href="/register" className="text-[#20334F] underline">Sign up</Link>
                </div>
            </form>
        </GuestLayout>
    );
}
