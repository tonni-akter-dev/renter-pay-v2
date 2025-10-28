'use client'
import React from "react";
import googleIcons from "@/../public/assets/icons/googleIcons.png";
import appleIcons from "@/../public/assets/icons/apple-logo.png";
import Image from "next/image";
import Link from "next/link";
import logo from '../../../../../public/assets/logo.png';
import PasswordInput from "../components/PasswordInput";

function Login() {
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
      <h1 className="text-h3 text-black mb-2 font-semibold text-center">Welcome Back</h1>
      <p className="text-center font-medium  text-base text-black mb-6">Let’s login to grab amazing deal</p>

      <button className="mb-6 w-full rounded-lg border border-neutral-40  py-4 flex items-center justify-center gap-4 text-base text-neutral-500 font-medium">
        <Image src={googleIcons} alt="A remote image" />
        Continue with Google
      </button>

      <button className="mb-6 w-full  rounded-lg border border-neutral-40  py-4 flex items-center justify-center gap-4 text-base text-neutral-500 font-medium">
        <Image src={appleIcons} className="size-4" alt="apple logo" />
        Continue with Apple
      </button>
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#CBD5E1]"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-neutral-200 text-xs">Or</span>
        </div>
      </div>

      <div className="flex flex-col gap-6 mb-2">
        <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
          <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={"rownok@gmail.com"}
            className="w-full focus:outline-none text-black text-base font-medium"
          />
        </div>
        <PasswordInput label="Password" />
      </div>
      <div className="flex items-center justify-between text-sm mb-6">
        <label className="flex items-center gap-2 text-base text-black ">
          <input type="checkbox" /> Remember me
        </label>
        <Link href="#" className="underline text-base text-black ">
          Forgot Password?
        </Link>
      </div>
      <button className="w-full bg-primary-500 text-primary-50 hover:bg-transparent hover:text-primary-500 rounded-lg py-3.5 border border-primary-500 font-medium">
        Login
      </button>

      <div className="flex gap-2 items-center mt-6 justify-center">
        <p className="text-base font-medium  text-black">{`Don't have an account?`} <Link className="underline text-[#59344F]" href={'/auth/register'}>Sign Up</Link></p>
      </div>
    </div>

  );
}

export default Login;
