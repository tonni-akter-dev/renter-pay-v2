import Link from "next/link";
import React from "react";
import Image from "next/image";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  YouTubeIcon,
} from "@/app/utils/Icons";

const Footer = () => {
  return (
    <footer
      className=" text-white py-10 lg:py-[70px]  rounded-tl-[40px] rounded-tr-[40px] mt-[70px]"
      style={{
        background: "linear-gradient(180deg, #251621 0%, #42233A 100%)",
      }}
    >
      <div className="px-4 md:px-4 container_px max-w-7xl mx-auto">
        {/* Footer Content */}
        <div className="flex md:flex-row flex-col justify-between gap-8 mb-8">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-xl font-medium text-[#FFFFFFB2] hover:text-white transition-colors"
                >
                  Property
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-xl font-medium text-[#FFFFFFB2] hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>

            {/* App Store Icons */}
            <div className="flex flex-col gap-2.5 mt-8">
              <Link
                href="#"
                className="bg-white rounded-lg hover:opacity-90 transition-opacity border border-black"
              >
                <div className="flex items-center gap-2 px-4 py-2">
                  <Image
                    src={"/assets/icons/apple-logo.png"}
                    alt=""
                    width={32}
                    height={32}
                  />
                  <div className="flex flex-col gap-0">
                    <p className="text-black text-sm font-semibold -mb-1">
                      Available on
                    </p>
                    <h3 className="text-black text-xl font-semibold -mt-1">
                      App Store
                    </h3>
                  </div>
                </div>
              </Link>
              <Link
                href="#"
                className="bg-white rounded-lg hover:opacity-90 transition-opacity border border-black"
              >
                <div className="flex items-center gap-2 px-4 py-2">
                  <Image
                    src={"/assets/icons/playstore.png"}
                    alt=""
                    width={32}
                    height={32}
                  />
                  <div className="flex flex-col gap-0">
                    <p className="text-black text-sm font-semibold -mb-1">
                      Available on
                    </p>
                    <h3 className="text-black text-xl font-semibold -mt-1">
                      Play Store
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Middle Section - Contact Us */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-h4 font-medium mb-1.5">Contact Us</h2>
            <div className="space-y-2 text-center md:text-left">
              <p className="text-xl font-medium text-[#FFFFFFB2] hover:text-white transition-colors">
                Burwood VIC 3125
              </p>
              <p className="text-xl font-medium text-[#FFFFFFB2] hover:text-white transition-colors">
                info@renterpay.com
              </p>
              <p className="text-xl font-medium text-[#FFFFFFB2] hover:text-white transition-colors">
                +61 0455 67
              </p>
            </div>
          </div>

          {/* Right Section - Follow Us */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-h4 font-medium mb-4 lg:ms-[90px]">Follow Us</h2>
            <div className="flex flex-col items-start lg:items-end">
              <div className="flex space-x-4 items-end">
                <Link
                  href="#"
                  className="hover:text-purple-300 transition-colors"
                >
                  <FacebookIcon />
                </Link>
                <Link
                  href="#"
                  className="hover:scale-105 transition-transform  border-[2px] border-white rounded-full h-9 aspect-square flex items-center justify-center"
                >
                  <InstagramIcon className="size-4 " />
                </Link>
                <Link
                  href="#"
                  className="hover:scale-105 transition-transform  border-[2px] border-white rounded-full h-9 aspect-square flex items-center justify-center"
                >
                  <TiktokIcon className="size-4" />
                </Link>
                <Link
                  href="#"
                  className="hover:scale-105 transition-transform  border-[2px] border-white rounded-full h-9 aspect-square flex items-center justify-center"
                >
                  <YouTubeIcon className="size-5" />
                </Link>
              </div>
              <div className="text-[#EEEBED] text-lg mt-2">
                © 2025 RenterPay. All rights reserved.
              </div>
            </div>
          </div>
        </div>

        {/* Copyright - Centered on all devices */}
      </div>
      <div className="px-4 md:px-4 container_px lg:px-[72px] mx-auto">
        <h1 className="footer_text">RenterPay</h1>
      </div>
    </footer>
  );
};

export default Footer;
