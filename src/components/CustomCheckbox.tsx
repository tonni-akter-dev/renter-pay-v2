import React from "react";

interface CheckboxProps {
    label: string;
    checked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    className?: string;
}

export const CustomCheckbox = ({ label, checked, onChange, disabled = false, className = "" }: CheckboxProps) => {
    return (
        <label
            className={`
        flex items-center cursor-pointer select-none
        ${disabled ? "cursor-not-allowed opacity-50" : ""}
        ${className}
      `}
        >
            <div className="relative">
                <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} disabled={disabled} />
                <div
                    className={`
           rounded-[4px] flex items-center justify-center
            bg-white border-2 transition-all duration-200
            ${checked ? "border-transparent" : "border-gray-300 hover:border-gray-400"}
          `}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 25"
                        fill="none"
                        className={`
              transition-all duration-200 transform
              ${checked ? "opacity-100 scale-100" : "opacity-0 scale-75"}
            `}
                    >
                        <path
                            d="M7.20156 3.91602C6.24678 3.91602 5.33111 4.2953 4.65598 4.97043C3.98085 5.64556 3.60156 6.56124 3.60156 7.51602V17.116C3.60156 18.0708 3.98085 18.9865 4.65598 19.6616C5.33111 20.3367 6.24678 20.716 7.20156 20.716H16.8016C17.7563 20.716 18.672 20.3367 19.3471 19.6616C20.0223 18.9865 20.4016 18.0708 20.4016 17.116V7.51602C20.4016 6.56124 20.0223 5.64556 19.3471 4.97043C18.672 4.2953 17.7563 3.91602 16.8016 3.91602H7.20156ZM16.6264 9.74082L10.6264 15.7408C10.5706 15.7967 10.5044 15.841 10.4315 15.8713C10.3586 15.9015 10.2805 15.9171 10.2016 15.9171C10.1226 15.9171 10.0445 15.9015 9.9716 15.8713C9.89871 15.841 9.8325 15.7967 9.77676 15.7408L7.37676 13.3408C7.2641 13.2282 7.2008 13.0753 7.2008 12.916C7.2008 12.7567 7.2641 12.6039 7.37676 12.4912C7.48943 12.3786 7.64223 12.3153 7.80156 12.3153C7.96089 12.3153 8.1137 12.3786 8.22636 12.4912L10.2016 14.4676L15.7768 8.89122C15.8325 8.83543 15.8988 8.79118 15.9717 8.76099C16.0445 8.7308 16.1227 8.71526 16.2016 8.71526C16.2805 8.71526 16.3586 8.7308 16.4315 8.76099C16.5044 8.79118 16.5706 8.83543 16.6264 8.89122C16.6821 8.947 16.7264 9.01323 16.7566 9.08612C16.7868 9.159 16.8023 9.23712 16.8023 9.31602C16.8023 9.39491 16.7868 9.47303 16.7566 9.54592C16.7264 9.6188 16.6821 9.68503 16.6264 9.74082Z"
                            fill="#6C0443"
                        />
                    </svg>
                </div>
            </div>
            <span className="ml-2 text-base text-neutral-500 font-medium">{label}</span>
        </label>
    );
};
