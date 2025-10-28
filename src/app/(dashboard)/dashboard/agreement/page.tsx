"use client";
import React from "react";
import TopHeader from "../../components/TopHeader";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RenewalTable from "./components/RenewalTable";
import ActiveTable from "./components/ActiveTable";

export default function Page() {
  const [selectedOption, setSelectedOption] = React.useState("active");

  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center flex-1 justify-between">
          <h3 className="text-black font-semibold text-2xl mb-0.5">
            Agreement
          </h3>
          <Select value={selectedOption} onValueChange={setSelectedOption}>
            <SelectTrigger className="w-[180px] font-medium text-neutral-700 h-12">
              <SelectValue placeholder="active" className="font-semibold" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active Agreement</SelectItem>
              <SelectItem value="renewal">Agreement Renewal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </TopHeader>

      {selectedOption === "renewal" && <RenewalTable />}
      {selectedOption === "active" && <ActiveTable />}
    </div>
  );
}
