/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import CardPayment from "./CardPayment";
import { Switch } from "@/components/ui/switch";
import BankPayment from "./BankPayment";
import CoinPayment from "./CoinPayment";

export default function PaymentForm() {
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

    const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        if (!agreed) {
            alert("Please agree to the missed payment agreement");
            return;
        }
       
        alert("Payment details saved successfully!");
    };

    const tabs = [
        { id: "card", label: "Add Card", icon: "💳" },
        { id: "bank", label: "Add Bank", icon: "🏦" },
        { id: "coin", label: "Add Coin", icon: "🪙" },
    ];

    return (
        <>
            <div className="flex  justify-between items-center gap-3 mb-8">
                <p className="text-xl font-semibold text-neutral-500">Auto-Rent Pay</p>
                <Switch defaultChecked />
            </div>
            <div className="">
                <div className="w-full overflow-hidden">
                    {/* Tabs */}
                    <div className="flex gap-5">
                        {tabs.map((tab) => (
                            <div key={tab.id} className={` ${activeTab === tab.id ? "bg-primary-50" : "bg-[#F5F6F7]"} p-6 rounded-[12px]`}>
                                <div className={`flex items-center mr-4 mb-4 `}>
                                    <div>
                                        <input id={`radio-${tab.id}`} type="radio" name="radio" className="hidden" checked={activeTab === tab.id} onChange={() => setActiveTab(tab.id)} />
                                        <label htmlFor={`radio-${tab.id}`} className="flex items-center cursor-pointer">
                                            {activeTab === tab.id && <span className="absolute size-3  rounded-full" style={{ marginLeft: "-14px", marginTop: "1px" }}></span>}
                                        </label>
                                    </div>
                                    <div>
                                        <p className={`mt-1 text-base font-medium ${activeTab === tab.id ? "text-[#2D021C]" : "text-[#42526D]"}`}> {tab.label}</p>
                                        <p className={`mt-1 text-sm ${activeTab === tab.id ? "text-[#2D021C]" : "text-[#42526D]"}`}> {tab.id}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Content */}
                    <div className="">
                        {/* Card Form */}
                        {activeTab === "card" && <CardPayment />}

                        {/* Bank Form */}
                        {activeTab === "bank" && <BankPayment />}

                        {/* Coin Form */}
                        {activeTab === "coin" && <CoinPayment />}
                    </div>
                </div>
            </div>
        </>
    );
}
