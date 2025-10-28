import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Funnel } from "lucide-react";
import { DateRangePicker } from "./picker";
import { Button } from "../ui/Button";

function DateFilter() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-max">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <span className="text-neutral-400">Filter</span>
            <Funnel size={14} className="ml-1 text-neutral-400" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="p-0 w-md bg-white ">
          <DateRangePicker closePicker={() => setOpen(false)} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default DateFilter;
