/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { CustomCheckbox } from "@/components/CustomCheckbox";
import Image from "next/image";
import React, { useState } from "react";
import dropdown from "/public/assets/icons/dropdown.png";

const CoinPayment = () => {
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
    const [isChecked, setIsChecked] = React.useState(false);

    const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        if (!agreed) {
            alert("Please agree to the missed payment agreement");
            return;
        }
      
        alert("Payment details saved successfully!");
    };

    // Coin Type dropdown options and state
    const coinTypes = [{ code: "Select" }, { code: "ETHERIUM" }, { code: "BTC" }, { code: "LITECOIN" }, { code: "DOGECOIN" }];
    const [selectedCoinType, setSelectedCoinType] = useState<string | null>(null);
    const [isCoinTypeOpen, setIsCoinTypeOpen] = useState(false);

    // Network dropdown options and state
    const networks = [{ code: "Select" }, { code: "ERC20" }, { code: "BEP20" }, { code: "TRC20" }, { code: "POLYGON" }];
    const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
    const [isNetworkOpen, setIsNetworkOpen] = useState(false);

    // Toggle functions for each dropdown
    const toggleCoinType = () => {
        setIsCoinTypeOpen(!isCoinTypeOpen);
        // Close the other dropdown when opening this one
        if (isNetworkOpen) setIsNetworkOpen(false);
    };

    const toggleNetwork = () => {
        setIsNetworkOpen(!isNetworkOpen);
        // Close the other dropdown when opening this one
        if (isCoinTypeOpen) setIsCoinTypeOpen(false);
    };

    // Select functions for each dropdown
    const selectCoinType = (coinTypeCode: string) => {
        setSelectedCoinType(coinTypeCode);
        setIsCoinTypeOpen(false);
    };

    const selectNetwork = (networkCode: string) => {
        setSelectedNetwork(networkCode);
        setIsNetworkOpen(false);
    };

    return (
        <form onSubmit={handleSubmit} className="">
            <div className="mb-5">
                <h2 className="text-xl font-semibold text-neutral-500 mb-5">Card Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="firstName" className="block text-neutral-500 text-xs font-medium">
                            Wallet Holder Name *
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
                    
                    {/* Coin Type Dropdown */}
                    <div className="relative border border-neutral-40 rounded-lg px-4 py-1.5 w-full min-h-[54px] cursor-pointer">
                        <div onClick={toggleCoinType} className="flex justify-between items-center">
                            <div>
                                <label htmlFor="coinType" className="block text-neutral-500 text-xs font-medium">
                                    Coin Type *
                                </label>
                                <button type="button" className="flex items-center space-x-1 text-neutral-50 font-medium hover:text-primary-500 focus:outline-none">
                                    <span className="text-neutral-500 text-base font-medium">{selectedCoinType ? coinTypes.find((c) => c.code === selectedCoinType)?.code : "Select"}</span>
                                </button>
                            </div>
                            <Image src={dropdown} alt="" width={20} height={20} />
                        </div>
                        {isCoinTypeOpen && (
                            <div className="absolute right-0 mt-2 w-full p-4 bg-white rounded-md z-10 border border-[#F1F1F2]" style={{ boxShadow: "0px 8px 28px 0px #14142B1A" }}>
                                <div className="py-1">
                                    {coinTypes.map((coinType) => (
                                        <button key={coinType.code} onClick={() => selectCoinType(coinType.code)} className={`flex gap-2 items-center w-full text-left p-2 text-base ${selectedCoinType === coinType.code ? "bg_gradient rounded-lg text-white font-medium !hover:bg-primary-500" : "text-neutral-900 font-medium "}`}>
                                            <span> {coinType.code}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    
                    <div className="border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]">
                        <label htmlFor="walletAddress" className="block text-neutral-500 text-xs font-medium">
                            Wallet Address *
                        </label>
                        <input
                            type="text"
                            id="walletAddress"
                            name="walletAddress"
                            defaultValue={"Sadman Sakib"}
                            // onChange={handleChange}

                            className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                        />
                    </div>

                    {/* Network Dropdown */}
                    <div className="relative border border-neutral-40 rounded-lg px-4 py-1.5 w-full min-h-[54px] cursor-pointer">
                        <div onClick={toggleNetwork} className="flex justify-between items-center">
                            <div>
                                <label htmlFor="network" className="block text-neutral-500 text-xs font-medium">
                                    Network *
                                </label>
                                <button type="button" className="flex items-center space-x-1 text-neutral-50 font-medium hover:text-primary-500 focus:outline-none">
                                    <span className="text-neutral-500 text-base font-medium">{selectedNetwork ? networks.find((n) => n.code === selectedNetwork)?.code : "Select"}</span>
                                </button>
                            </div>
                            <Image src={dropdown} alt="" width={20} height={20} />
                        </div>
                        {isNetworkOpen && (
                            <div className="absolute right-0 mt-2 w-full p-4 bg-white rounded-md z-10 border border-[#F1F1F2]" style={{ boxShadow: "0px 8px 28px 0px #14142B1A" }}>
                                <div className="py-1">
                                    {networks.map((network) => (
                                        <button key={network.code} onClick={() => selectNetwork(network.code)} className={`flex gap-2 items-center w-full text-left p-2 text-base ${selectedNetwork === network.code ? "bg_gradient rounded-lg text-white font-medium !hover:bg-primary-500" : "text-neutral-900 font-medium "}`}>
                                            <span> {network.code}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <CustomCheckbox label="I agree with missed payment agreement" checked={isChecked} onChange={() => setIsChecked(!isChecked)} />

            <button className="bg_gradient py-2 px-4 rounded-[6px] mt-5 text-sm text-primary-50 ">Save</button>
        </form>
    );
};

export default CoinPayment;