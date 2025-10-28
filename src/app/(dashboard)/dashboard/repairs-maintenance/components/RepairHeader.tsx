import { useState } from "react";
import add_circle from '/public/assets/icons/add-circle.svg'
import Image from "next/image";
import RepairRequestDialog from "./RepairRequestDialog";

type TabType = "active" | "complete";

const RepairHeader = () => {
    const [activeTab, setActiveTab] = useState<TabType>("active");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const tabs: { id: TabType; label: string }[] = [
        { id: "active", label: "Active" },
        { id: "complete", label: "Complete" },
    ];

    const tabIndex = tabs.findIndex((tab) => tab.id === activeTab);
    const slidePosition = tabIndex * 100;

    const openDialog = () => {
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
    };

    return (
        <>
            <div className='mt-6 flex justify-between items-center mb-8'>
                <div className="flex items-center justify-between ">
                    <div className="relative flex gap-0 bg-white rounded-lg p-1 shadow-sm w-fit">
                        <div
                            className="absolute top-1 bottom-1 left-1 bg_gradient rounded-md transition-all duration-500 ease-out"
                            style={{
                                width: `calc(50% - 4px)`,
                                transform: `translateX(${slidePosition}%)`,
                            }}
                        />

                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative text-center w-28 py-2 rounded-md font-medium transition-colors duration-500 ease-out z-10 ${activeTab === tab.id ? "text-white" : "text-neutral-500"}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={openDialog}
                    className="border border-[#DFE2E6] flex gap-1 items-center text-neutral-500 text-base font-medium py-3.5 px-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Issue A Request <Image src={add_circle} alt="" width={20} height={20} />
                </button>
            </div>

            <RepairRequestDialog isOpen={isDialogOpen} onClose={closeDialog} />
        </>
    )
}

export default RepairHeader;