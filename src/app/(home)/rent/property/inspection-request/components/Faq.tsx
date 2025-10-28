import React, { useState } from 'react';
import { Plus, Minus } from "lucide-react";

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const FAQAccordion = () => {
    const [openItem, setOpenItem] = useState<string>('item-1');

    const faqData: FAQItem[] = [
        {
            id: 'item-1',
            question: 'How long does an inspection take?',
            answer: 'Most inspections take 20–45 minutes, depending on the size of the property. Our agent will guide you through each feature and answer your questions during the visit.'
        },
        {
            id: 'item-2',
            question: 'Can I reschedule my appointment?',
            answer: 'Yes, you can reschedule your appointment up to 24 hours before the scheduled time. Simply contact our support team or use your online account to make changes to your booking.'
        },
        {
            id: 'item-3',
            question: 'Do I need to bring documents?',
            answer: 'Please bring a valid photo ID and any relevant property documents you may have. If you\'re a tenant, we recommend bringing your lease agreement. Our agent will let you know if any specific documents are needed for your particular inspection.'
        },
        {
            id: 'item-4',
            question: 'Is there a fee to book an inspection?',
            answer: 'The initial inspection is typically free of charge. However, certain specialized inspections or additional services may incur fees. Any applicable costs will be clearly explained before you confirm your booking.'
        }
    ];

    const toggleItem = (itemId: string) => {
        setOpenItem(openItem === itemId ? '' : itemId);
    };

    return (
        <div className="w-full max-w-2xl mx-auto pt-[72px]">
            <h2 className="text-h3 font-semibold text-center mb-6 text-black">Frequently Asked Questions</h2>

            <div className="space-y-2">
                {faqData.map((item) => (
                    <div
                        key={item.id}
                        style={{ background: " linear-gradient(270deg, #FAF5FF 0%, #FCF4FF 100%)" }}
                        className=" px-7 py-[18px]  rounded-lg overflow-hidden bg-white shadow-sm"
                    >
                        <button
                            onClick={() => toggleItem(item.id)}
                            className="w-full text-left flex items-center  justify-between hover:bg-gray-50 transition-colors duration-200 "
                            aria-expanded={openItem === item.id}
                            aria-controls={`content-${item.id}`}
                        >
                            <span className="font-semibold text-xl text-primary-900 pr-4">{item.question}</span>
                            <span className="flex-shrink-0 transition-all duration-200">
                                {openItem === item.id ? (
                                    <Minus className="w-5 h-5 text-primary-900" />
                                ) : (
                                    <Plus className="w-5 h-5 text-primary-900" />
                                )}
                            </span>
                        </button>

                        <div
                            id={`content-${item.id}`}
                            className={`transition-all duration-300 ease-in-out ${openItem === item.id
                                ? 'max-h-96 opacity-100  pt-2.5'
                                : 'max-h-0 opacity-0 overflow-hidden'
                                }`}
                        >
                            <div className=" text-primary-900 text-base font-medium ">
                                <p>{item.answer}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQAccordion;