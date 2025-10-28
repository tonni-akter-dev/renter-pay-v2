import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Funnel } from "lucide-react";
import { Button } from "../ui/Button";

function FilterDropdown({
  filterOptions,
  activeFilter,
  handleChange,
}: {
  filterOptions: string[];
  activeFilter: string;
  handleChange: (filter: string) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-10">
          <span className="text-neutral-400">Filter</span>
          <Funnel size={14} className="ml-1 text-neutral-400" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="p-2">
        {filterOptions.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => handleChange(option)}
            className={`cursor-pointer capitalize  ${
              activeFilter === option
                ? "bg_gradient text-white font-medium !hover:text-white "
                : ""
            }`}
          >
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default FilterDropdown;
