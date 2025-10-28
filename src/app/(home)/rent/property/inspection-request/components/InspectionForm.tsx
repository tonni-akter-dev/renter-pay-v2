'use client'
import React, { useState } from 'react'
import dropdown from '../../../../../../../public/assets/icons/dropdown.png'
import Image from 'next/image';
import { CustomCheckbox } from '@/components/CustomCheckbox';
import SuccessModal from './SuccessModal';

const InspectionForm = () => {
    const [showModal, setShowModal] = useState(false);

    const closeModal = () => {
        setShowModal(false);
    };

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        setShowModal(true);
        e.preventDefault();
    };

    const currencies = [
        { code: "In-Person Visit" },
        { code: "Virtual Tour" },
    ];

    const [selectedCurrency, setSelectedCurrency] = useState<string | null>(null);
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

    const toggleCurrency = () => {
        setIsCurrencyOpen(!isCurrencyOpen);
    };
    
    const selectCurrency = (currencyCode: string) => {
        setSelectedCurrency(currencyCode);
        setIsCurrencyOpen(false);
    };
    
    const [isChecked, setIsChecked] = React.useState(false);

    return (
        <div className="w-full">
            <h2 className="text-h5 font-semibold text-primary-500 mb-5 text-center">Inspection Request Form</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-5">
                    <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            First Name *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            defaultValue={"Sadman Sakib"}
                            onChange={handleChange}
                            
                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                </div>

                <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                    <label htmlFor="email" className="block text-neutral-500 text-xs font-medium">
                        Email *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        
                        className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                    />
                </div>

                <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                    <label htmlFor="phone" className="block text-neutral-500 text-xs font-medium">
                        Phone *
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        
                        className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                        <label htmlFor="preferredDate" className="block text-neutral-500 text-xs font-medium">
                            Preferred Date *
                        </label>
                        <input
                            type="date"
                            id="preferredDate"
                            name="preferredDate"
                            value={formData.preferredDate}
                            onChange={handleChange}
                            
                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                    <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                        <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                            Preferred Time *
                        </label>
                        <input
                            type="time"
                            id="preferredTime"
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleChange}
                            
                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                </div>

                <div className="relative border border-neutral-40 rounded-lg px-4 py-1.5 w-full min-h-[54px] cursor-pointer">
                    <div onClick={toggleCurrency} className='flex justify-between items-center'>
                        <div>
                            <label htmlFor="inspectionType" className="block text-neutral-500 text-xs font-medium">
                                Inspection Type *
                            </label>
                            <button
                                type='button'
                                className="flex items-center space-x-1 text-neutral-50 font-medium hover:text-primary-500 focus:outline-none"
                            >
                                <span className="text-neutral-500 text-base font-medium">
                                    {selectedCurrency
                                        ? currencies.find((c) => c.code === selectedCurrency)?.code
                                        : "In-Person Visit"}
                                </span>
                            </button>
                        </div>
                        <Image src={dropdown} alt="" width={20} height={20} />
                    </div>
                    {isCurrencyOpen && (
                        <div className="absolute right-0 mt-2 w-full p-4 bg-white rounded-md z-10 border border-[#F1F1F2]" style={{ boxShadow: '0px 8px 28px 0px #14142B1A' }}>
                            <div className="py-1">
                                {currencies.map((currency) => (
                                    <button
                                        key={currency.code}
                                        onClick={() => selectCurrency(currency.code)}
                                        className={`flex gap-2 items-center w-full text-left p-2 text-base ${selectedCurrency === currency.code
                                            ? "bg_gradient rounded-lg text-white font-medium !hover:bg-primary-500"
                                            : "text-neutral-900 font-medium "
                                            }`}>

                                        <span> {currency.code}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <CustomCheckbox
                    label="I agree to the Terms & Privacy Policy"
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                />

                <div className="flex justify-center">
                    <button  className="login_btn bg_gradient text-primary-50 text-base font-medium px-4 py-2 rounded-md h-[48px] w-full md:w-[200px] transition-colors duration-200 border border-primary-500 !hover:bg-white hover:text-primary-500">
                        Submit Request
                    </button>
                </div>
            </form>

            {showModal && (
              <SuccessModal closeModal={closeModal}/>
            )}
        </div>
    )
}

export default InspectionForm;