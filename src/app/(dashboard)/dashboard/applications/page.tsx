"use client";
import FilterDropdown from "@/components/shared/FilterDropdown";
import TopHeader from "../../components/TopHeader";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Badge from "@/components/shared/Badge";
import { DownloadIcon } from "@/app/utils/Icons";
import { Button } from "@/components/ui/Button";

const scheduledData = [
  {
    id: "1",
    address: "987 Birch Boulevard",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "In-person",
    status: "Completed",
    statusText: "Credit Check Approved",
    remark: "",
  },
  {
    id: "2",
    address: "456 Oak Avenue",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "AR",
    status: "Pending",
    statusText: "Reference Checked",
    remark: "",
  },
  {
    id: "3",
    address: "123 Elm Street",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "In-person",
    status: "Completed",
    statusText: "Completed",
    remark: "Rejected due to incomplete documents.",
  },
  {
    id: "4",
    address: "654 Cedar Lane",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "In-person",
    status: "Approved",
    statusText: "Submitted",
    remark: "Rejected due to incomplete documents.",
  },
  {
    id: "5",
    address: "321 Maple Drive",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "In-person",
    status: "Rejected",
    statusText: "Assessed rental Threshold",
    remark: "",
  },
  {
    id: "6",
    address: "789 Pine Road",
    monthlyRent: "$450/week",
    appliedDate: "8 Aug, 2025 10:00 AM",
    inspectionType: "AR",
    status: "Approved",
    statusText: "Submitted",
    remark: "Rejected due to incomplete documents.",
  },
];

export default function Page() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filterOptions = ["all", "approved", "completed"];

  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center">
          <h3 className="text-black font-semibold text-2xl mb-0.5">
            Applications
          </h3>
        </div>
      </TopHeader>
      <div className="flex justify-end">
        <FilterDropdown
          filterOptions={filterOptions}
          activeFilter={activeFilter}
          handleChange={(filter: string) => {
            setActiveFilter(filter);
          }}
        />
      </div>

      <Table className="bg-white p-2 rounded-xl px-4">
        <TableHeader className="bg-[#F6F6F6] h-12">
          <TableRow>
            <TableHead>Property Address</TableHead>
            <TableHead>Monthly Rent</TableHead>
            <TableHead>Applied Date</TableHead>
            <TableHead>status</TableHead>
            <TableHead>Remark</TableHead>
            <TableHead className="text-center">Receipt</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scheduledData.map((invoice) => (
            <TableRow
              key={invoice.id}
              className="h-14 text-neutral-700 hover:bg-neutral-20/80"
            >
              <TableCell className="font-medium ">{invoice.address}</TableCell>
              <TableCell>{invoice.monthlyRent}</TableCell>
              <TableCell>{invoice.appliedDate}</TableCell>
              <TableCell>
                <Badge status={invoice.status}>{invoice.statusText}</Badge>
              </TableCell>
              <TableCell className="text-center">
                {invoice.remark ? invoice.remark : "-"}
              </TableCell>
              <TableCell>
                <div className="flex gap-2  items-center justify-end">
                  <Button variant={"outline"}>
                    Download
                    <DownloadIcon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="">
          <TableRow className="">
            <TableCell colSpan={6} className="h-8"></TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
