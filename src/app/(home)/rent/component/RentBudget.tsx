import { Minus } from "@/app/utils/Icons";
import React, { useState } from "react";
import PriceRangeSlider from "./PriceRangeSlider";
import { Plus } from "lucide-react";

const RentBudget = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="p-6 mb-4 rounded-xl border border-[#E6E9ED] bg-white">
      <div className="flex justify-between items-center ">
        <h3 className="text-xl font-semibold text-[#252B37]">Rent Budget</h3>
        <button onClick={toggleCollapse} className="cursor-pointer">
          {isCollapsed ? <Plus /> : <Minus />}
        </button>
      </div>
      {!isCollapsed && (
        <div className="transition-all duration-300 ease-in-out  mt-6">
          <PriceRangeSlider />
        </div>
      )}
    </div>
  );
};

export default RentBudget;