import React from "react";
import Image from "next/image";
import '../../globals.css';
import loginimage from '../../../../public/assets/login-right-building.jpg';

function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="lg:px-[72px] px-4 mx-auto">
          <div className="min-h-screen grid grid-cols-12 gap-[70px] items-center">
            <div className="col-span-12 lg:col-span-5 w-full">
              {children}
            </div>

            <div className="col-span-12 lg:col-span-7 relative  py-[56px]" >
              <Image
                src={loginimage}
                alt="Login right img"
                // fill
                style={{ objectFit: 'cover' }}
                className="w-full"
                priority
              />
              <p className="text-h5 absolute top-20 right-10  text-white font-semibold  text-right">Browse thousands of properties to buy, sell, <br /> or rent with trusted agents.</p>

            </div>
          </div>
        </div>
      </body>
    </html >
  );
}

export default AuthLayout;