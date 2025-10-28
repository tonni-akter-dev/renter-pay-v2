import { useState } from "react";
import { JSX } from "react/jsx-runtime";
import UpcomingPayments from "./UpcomingPayments";
import PaymentHistory from "./PaymentHistory";
import PaymentOverdue from "./PaymentOverdue";
import SetPaymentMethod from "./SetPaymentMethod";

type TabType = "upcoming" | "history" | "overdue" | "set-method";

function PaymentTabs() {
    const [activeTab, setActiveTab] = useState<TabType>("upcoming");

    const tabs: { id: TabType; label: string }[] = [
        { id: "upcoming", label: "Upcoming Payments" },
        { id: "history", label: "Payment History" },
        { id: "overdue", label: "Payment Overdue" },
        { id: "set-method", label: "Set Payment Method" },
    ];

    const tabComponents: Record<TabType, JSX.Element> = {
        upcoming: <UpcomingPayments />,
        history: <PaymentHistory />,
        overdue: <PaymentOverdue />,
        "set-method": <SetPaymentMethod />,
    };

    return (
        <div>
            {/* Tab Navigation Bar */}
            <div className="relative flex bg-white rounded-lg p-1 shadow-sm mb-4 w-fit mt-6">
                {/* Tab Buttons */}
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        // The button itself is transparent, the text color changes
                        className={`relative  w-fit flex-1 text-center  lg:whitespace-nowrap py-2 px-4 rounded-md font-medium transition-colors duration-300 ease-out z-10 ${activeTab === tab.id ? "text-neutral-50 bg-primary-500" : "text-neutral-500"}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Render the Active Component Below the Tabs */}
            <main>{tabComponents[activeTab]}</main>
        </div>
    );
}

export default PaymentTabs;
