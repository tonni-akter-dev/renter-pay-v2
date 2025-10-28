import { Minus } from "@/app/utils/Icons";
import React, { useState } from "react";
import AddressSearch from "./AddressSearch";
import { Plus } from "lucide-react";

const Suburb = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`p-6 mb-4 rounded-xl border border-[#E6E9ED] bg-white transition-all duration-300 ${isCollapsed ? 'h-auto' : 'h-[280px]'}`}>
      <div className="flex justify-between items-center ">
        <h3 className="text-xl font-semibold text-[#252B37]">Suburb</h3>
        <button onClick={toggleCollapse} className="cursor-pointer">
          {isCollapsed ? <Plus /> : <Minus />}
        </button>
      </div>
      {!isCollapsed && (
        <div className="transition-all duration-300 ease-in-out pt-3.5 border-t border-[#E5E9EE] mt-3">
          <AddressSearch />
        </div>
      )}
    </div>
  );
};

export default Suburb;