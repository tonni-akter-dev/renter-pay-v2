'use client'
import React from "react";
import TopHeader from "../../components/TopHeader";
import PaymentTabs from "./components/PaymentTabs";

const PaymentManagement = () => {
    return (
        <div>
            <TopHeader>
                <div className="flex items-center">
                    <h3 className="text-black font-semibold text-2xl mb-0.5">Payment Management</h3>
                </div>
            </TopHeader>

            <PaymentTabs />
        </div>
    );
};

export default PaymentManagement;
