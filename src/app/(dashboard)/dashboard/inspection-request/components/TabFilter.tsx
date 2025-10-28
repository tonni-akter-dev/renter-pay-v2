import { useState } from "react";
import FilterDropdown from "@/components/shared/FilterDropdown";

type TabType = "scheduled" | "pending" | "history";
type FilterType = "all" | "approved" | "completed";

function TabFilter() {
    const [activeTab, setActiveTab] = useState<TabType>("scheduled");
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");

    const filterOptions = ["all", "approved", "completed"];

    const tabs: { id: TabType; label: string }[] = [
        { id: "scheduled", label: "Scheduled" },
        { id: "pending", label: "Pending" },
        { id: "history", label: "History" },
    ];

    const tabIndex = tabs.findIndex((tab) => tab.id === activeTab);
    const slidePosition = tabIndex * 100;
    return (
        <div className="flex items-center justify-between mb-8">
            <div className="relative flex gap-0 bg-white rounded-lg p-1 shadow-sm w-fit">
                <div
                    className="absolute top-1 bottom-1 left-1 bg_gradient rounded-md transition-all duration-500 ease-out"
                    style={{
                        width: `calc(33.333% - 4px)`,
                        transform: `translateX(${slidePosition}%)`,
                    }}
                />

                {tabs.map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`relative text-center w-28   py-2 rounded-md font-medium transition-colors duration-500 ease-out z-10 ${activeTab === tab.id ? "text-neutral-50 bg-primary-500" : "text-neutral-500"}`}>
                        {tab.label}
                    </button>
                ))}
            </div>

            <FilterDropdown filterOptions={filterOptions} activeFilter={activeFilter} handleChange={(filter: string) => setActiveFilter(filter as FilterType)} />
        </div>
    );
}

export default TabFilter;
