/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { CustomCheckbox } from "@/components/CustomCheckbox";
import React, { useState } from "react";

const BankPayment = () => {
    const [activeTab, setActiveTab] = useState("card");
    const [formData, setFormData] = useState({
        cardHolderName: "Mehhub",
        cardNumber: "Rownok",
        expiryDate: "Rownok@gmail.com",
        cvv: "+123 456 7890",
        bankName: "",
        accountNumber: "",
        routingNumber: "",
        coinType: "",
        walletAddress: "",
    });
    const [agreed, setAgreed] = useState(false);

    const handleInputChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const [isChecked, setIsChecked] = React.useState(false);

    const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        if (!agreed) {
            alert("Please agree to the missed payment agreement");
            return;
        }
  
        alert("Payment details saved successfully!");
    };
    return (
        <form onSubmit={handleSubmit} className="">
            <div className="mb-5">
                <h2 className="text-xl font-semibold text-neutral-500 mb-5">Bank Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            Account Holder Name *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            defaultValue={"Sadman Sakib"}
                            // onChange={handleChange}

                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            Bank Name *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            defaultValue={"Sadman Sakib"}
                            // onChange={handleChange}

                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>

                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            Account Number / IBAN *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            defaultValue={"Sadman Sakib"}
                            // onChange={handleChange}

                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            Branch / Routing Number *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            defaultValue={"Sadman Sakib"}
                            // onChange={handleChange}
                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>
                </div>
            </div>

            <CustomCheckbox label="I agree with missed payment agreement" checked={isChecked} onChange={() => setIsChecked(!isChecked)} />

            <button className="bg_gradient py-2 px-4 rounded-[6px] mt-5 text-sm text-primary-50 ">Save</button>
        </form>
    );
};

export default BankPayment;
