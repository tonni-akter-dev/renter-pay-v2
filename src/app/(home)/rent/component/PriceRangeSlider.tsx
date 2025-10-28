import React, { useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

const PriceRangeSlider = () => {
  const [value, setValue] = useState<[number, number]>([277000, 670000]);
  const [minInput, setMinInput] = useState(value[0].toString());
  const [maxInput, setMaxInput] = useState(value[1].toString());
  
  const handleInput = (newValue: [number, number]) => {
    setValue(newValue);
    setMinInput(newValue[0].toString());
    setMaxInput(newValue[1].toString());
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setMinInput(rawValue);
    
    const newValue = parseInt(rawValue, 10);
    if (!isNaN(newValue) && newValue >= 277000 && newValue <= value[1]) {
      setValue([newValue, value[1]]);
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setMaxInput(rawValue);
    
    const newValue = parseInt(rawValue, 10);
    if (!isNaN(newValue) && newValue <= 607000 && newValue >= value[0]) {
      setValue([value[0], newValue]);
    }
  };

  const handleMinBlur = () => {
    const newValue = parseInt(minInput.replace(/[^0-9]/g, ''), 10) || 277000;
    const clampedValue = Math.max(277000, Math.min(newValue, value[1]));
    setMinInput(clampedValue.toString());
    setValue([clampedValue, value[1]]);
  };

  const handleMaxBlur = () => {
    const newValue = parseInt(maxInput.replace(/[^0-9]/g, ''), 10) || 607000;
    const clampedValue = Math.min(607000, Math.max(newValue, value[0]));
    setMaxInput(clampedValue.toString());
    setValue([value[0], clampedValue]);
  };

  const formatCurrency = (value: string) => {
    const num = parseInt(value.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? '' : `$${num.toLocaleString()}`;
  };

  return (
    <div className="price-range-slider pt-3.5 border-t border-[#E5E9EE]">
      <RangeSlider
        className="custom-range-slider"
        min={277000}
        max={607000}
        step={10000}
        value={value}
        onInput={handleInput}
      />
      <div className="w-full flex gap-2 mt-3">
        <div className="text-xs font-normal bg-[#F4F6F8] w-full flex flex-col gap-2.5 items-start text-[#697483] rounded-lg px-4 py-2">
          Minimum
          <input
            type="text"
            value={formatCurrency(minInput)}
            onChange={handleMinChange}
            onBlur={handleMinBlur}
            className="text-base font-medium text-black bg-transparent w-full outline-none"
            placeholder="$277,000"
          />
        </div>
        <div className="text-xs font-normal bg-[#F4F6F8] w-full flex flex-col gap-2.5 items-start text-[#697483] rounded-lg px-4 py-2">
          Maximum
          <input
            type="text"
            value={formatCurrency(maxInput)}
            onChange={handleMaxChange}
            onBlur={handleMaxBlur}
            className="text-base font-medium text-black bg-transparent w-full outline-none"
            placeholder="$607,000"
          />
        </div>
      </div>
    </div>
  );
};

export default PriceRangeSlider;