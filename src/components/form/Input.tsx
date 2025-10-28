import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  type?: string;
  containerClassName?: string;
  defaultValue?: string;
}

function Input({
  label,
  value,
  onChange,
  className,
  placeholder,
  type,
  containerClassName,
  defaultValue,
}: IProps) {
  return (
    <div
      className={cn(
        "border border-neutral-40  rounded-lg py-1.5 px-3",
        containerClassName
      )}
    >
      <label htmlFor="issue" className="block text-xs text-neutral-500  mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value !== undefined ? value : undefined}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        id="issue"
        className={cn(
          "w-full text-neutral-900 font-medium py-1 text-sm focus:outline-none",
          className
        )}
        defaultValue={defaultValue}
      ></input>
    </div>
  );
}

export default Input;
