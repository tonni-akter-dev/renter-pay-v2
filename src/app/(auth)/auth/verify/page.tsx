'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from '../../../../../public/assets/logo.png';
import PasswordInput from "../components/PasswordInput";

function Verify() {
    return (

        <div className="w-full">
            <div className="flex justify-center mb-6">
                <Link
                    href="/"
                    className="flex text-center items-center gap-1 text-[26px] font-bold text-primary-500"
                >
                    <Image src={logo} alt="" />
                    RenterPay
                </Link>
            </div>
            <h1 className="text-h3 text-black mb-2 font-semibold text-center">Verify Your Account</h1>
            <p className="text-center font-medium  text-base text-black mb-6">Enter the otp  send to your email and phone number</p>
            <div className="flex flex-col gap-6 mb-2">
                <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
                    <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                        Verify Email OTP *
                    </label>
                    <input
                        type="number"
                        id="otp"
                        name="otp"
                        defaultValue={"rownok@gmail.com"}
                        className="w-full focus:outline-none text-black text-base font-medium"
                    />
                </div>
                <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
                    <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                        Verify Email OTP *
                    </label>
                    <input
                        type="number"
                        id="otp"
                        name="otp"
                        defaultValue={"rownok@gmail.com"}
                        className="w-full focus:outline-none text-black text-base font-medium"
                    />
                </div>
            </div>
eeeee
            <button className="w-full bg-primary-500 text-primary-50 hover:bg-transparent hover:text-primary-500 rounded-lg py-3.5 border border-primary-500 font-medium">
                Login
            </button>

            <div className="flex gap-2 items-center mt-6 justify-center">
                <p className="text-base font-medium  text-black">{`Don't have an account?`} <Link className="underline text-[#59344F]" href={'/auth/register'}>Sign Up</Link></p>
            </div>
        </div>

    );
}

export default Verify;
