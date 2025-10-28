import { propertyType } from "@/app/utils/data";
import { Minus } from "@/app/utils/Icons";
import { PropertyTypeKey, PropertyTypeProps } from "@/app/utils/type";
import { Checkbox } from "@/components/ui/checkbox";
import React, { useState } from "react";
import { Plus } from "lucide-react";

const PropertyType: React.FC<PropertyTypeProps> = ({
  propertyTypes,
  onHandlePropertyTypeChange,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
// sdfdsf
  return (
    <div className={`p-6 mb-4 rounded-xl border border-[#E6E9ED] bg-white transition-all duration-300 ${isCollapsed ? 'h-auto' : ''}`}>
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-[#252B37]">Property Type</h3>
        <button onClick={toggleCollapse} className="cursor-pointer">
          {isCollapsed ? <Plus /> : <Minus />}
        </button>
      </div>
      {!isCollapsed && (<div className="space-y-3 pt-3.5 border-t border-[#E5E9EE] mt-3">
        {propertyType.map(({ key, label }) => {
          const typedKey = key as PropertyTypeKey;
          return (
            <div key={key} className="flex items-center">
              <Checkbox
                className="data-[state=checked]:bg-primary-500 data-[state=checked]:border-primary-500"
                id={typedKey}
                checked={propertyTypes[typedKey]}
                onCheckedChange={() => onHandlePropertyTypeChange(typedKey)}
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
      </div>)}
    </div>
  );
};

export default PropertyType;