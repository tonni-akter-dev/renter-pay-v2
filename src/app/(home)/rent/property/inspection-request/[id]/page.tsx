'use client'
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import Container from '@/components/shared/Container';
import React, { useState } from 'react';
import Image from 'next/image';
import InspectionForm from '../components/InspectionForm';
import bed from "../../../../../../../public/assets/bed.png";
import bath from "../../../../../../../public/assets/bath.png";
import size from "../../../../../../../public/assets/size.svg";
import Faq from '../components/Faq';

const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Rent", href: "/rent" },
    { label: "Maple Grove Garden House", href: "/rent" },
    { label: "Inspection Request", isActive: true },
];

const features = [
    {
        name: "Bed- 07",
        icon: bed,
    },
    {
        name: "Bathroom- 04",
        icon: bath,
    },
    {
        name: "2500sft",
        icon: size,
    },
];

const InspectionRequest = () => {
    return (
        <div>
            <Breadcrumbs items={breadcrumbItems} />
            <Container>
                <div className="py-6 md:py-12">
                    <div className='text-center'>
                        <h1 className="text-h3 font-semibold text-black">Schedule a Property Inspection</h1>
                        <p className='text-neutral-500 text-base mt-4'>Book a convenient time to visit and explore the property in person.</p>
                    </div>
                    <div className="grid grid-cols-1 justify-between items-center lg:grid-cols-12 gap-6 lg:gap-10 mt-6 md:mt-10">
                        {/* Left side - Form */}
                        <div className='lg:col-span-6 col-span-12 order-2 lg:order-1'>
                            <InspectionForm />
                        </div>
               
                        {/* Right side - Property Details */}
                        <div className="lg:col-span-6 col-span-12 order-1 lg:order-2">
                            <div className="relative">
                                <Image
                                    height={400}
                                    width={800}
                                    className='w-full rounded-[12px] h-auto'
                                    src="https://picsum.photos/seed/maple-grove-1/800/600.jpg"
                                    alt="Maple Grove Garden House" />

                                <div className='absolute top-3 md:top-5 right-3 md:right-5 rounded-[12px] bg-white p-3 md:p-5 max-w-[90%] md:max-w-full' style={{ boxShadow: '0px 8px 28px 0px #14142B1A' }}>
                                    <h3 className='text-h5 font-semibold text-black mb-2'>Maple Grove Garden House</h3>
                                    <div className='flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-[18px]'>
                                        {features.map((feature, index) => (
                                            <p
                                                key={index}
                                                className="text-sm md:text-base text-[#7E8B9C] flex gap-1 items-center"
                                            >
                                                <Image className="size-[16px] md:size-[20px]" src={feature?.icon} alt="" />
                                                {feature.name}
                                            </p>
                                        ))}
                                    </div>
                                    <p className='text-[#7E8B9C] text-sm md:text-base font-medium my-3'>New York, USA</p>
                                    <span className="text-lg md:text-xl font-medium text-black ">
                                        $280
                                        <span className="text-[#505F79] text-sm">/week</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
            <Faq />
        </div>
    )
}

export default InspectionRequest;