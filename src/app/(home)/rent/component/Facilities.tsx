import { facilities } from "@/app/utils/data";
import { Minus } from "@/app/utils/Icons";
import { FacilityKey, FacilityProps } from "@/app/utils/type";
import { Checkbox } from "@/components/ui/checkbox";
import React, { useState } from "react";
import { Plus } from "lucide-react";

const Facilities: React.FC<FacilityProps> = ({
  facilities: facilityStates,
  onHandleFacilityChange,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const visibleFacilities = expanded ? facilities : facilities.slice(0, 3);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`p-6 mb-4 rounded-xl border border-[#E6E9ED] bg-white transition-all duration-300 ${isCollapsed ? 'h-auto' : ''}`}>
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-[#252B37]">Amenities</h3>
        <button onClick={toggleCollapse} className="cursor-pointer">
          {isCollapsed ? <Plus /> : <Minus />}
        </button>
      </div>

      {!isCollapsed && (
        <div className="space-y-3 pt-3.5 border-t border-[#E5E9EE] mt-3">
          <div className="space-y-3">
            {visibleFacilities.map(({ key, label }) => {
              const typedKey = key as FacilityKey;
              return (
                <div key={key} className="flex items-center">
                  <Checkbox
                    className="data-[state=checked]:bg-primary-500 data-[state=checked]:border-primary-500"
                    id={typedKey}
                    checked={facilityStates[typedKey]}
                    onCheckedChange={() => onHandleFacilityChange(typedKey)}
                  />
                  <label
                    htmlFor={typedKey}
                    className="ml-3 text-base font-medium text-black cursor-pointer select-none"
                  >
                    {label}
                  </label>
                </div>
              );
            })}
            {facilities.length > 3 && (
              <div className="pt-2">
                {!expanded ? (
                  <button
                    onClick={() => setExpanded(true)}
                    className="text-[#6C0443] underline text-sm font-medium hover:text-[#6a004b] transition-colors"
                  >
                    see more
                  </button>
                ) : (
                  <button
                    onClick={() => setExpanded(false)}
                    className="text-[#6C0443] underline text-sm font-medium hover:text-[#6a004b] transition-colors"
                  >
                    see less
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Facilities;