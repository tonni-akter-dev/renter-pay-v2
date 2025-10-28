import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import React from "react";
import { EllipsisVertical, Key } from "lucide-react";
import { AgreementIcon } from "@/app/utils/sidebar-icons";

const data = [
  {
    propertyAddress: "987 Birch Boulevard",
    landlordDetails: {
      name: "Mehbulur Rahman",
      email: "sufiyan123@gmail.com",
      phone: "+1234567890",
    },
    agentDetails: {
      name: "Mehbulur Rahman",
      email: "sufiyan123@gmail.com",
      phone: "+1234567890",
    },
    currentRent: "$450",
    leaseDuration: "2 years",
    contractExpiry: "Jan 15, 2025",
    agreement: "...",
  },
];

export default function ActiveTable() {
  return (
    <div>
      <Table className="bg-white p-2 rounded-xl px-4">
        <TableHeader className="bg-[#F6F6F6] h-12">
          <TableRow>
            <TableHead>Property Address</TableHead>
            <TableHead>Landlord Details</TableHead>
            <TableHead>Agent Details</TableHead>
            <TableHead>Current Rent</TableHead>
            <TableHead>Lease Duration</TableHead>
            <TableHead>Contact Expiry</TableHead>
            <TableHead className="text-start">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <TableRow
              key={index}
              className="h-14 text-neutral-700 hover:bg-neutral-20/80"
            >
              <TableCell>{item.propertyAddress}</TableCell>
              <TableCell>
                <div className="text-sm">
                  <span>{item.landlordDetails.name}</span>
                  <br />
                  <span>Email: {item.landlordDetails.email}</span>
                  <br />
                  <span>Phone No: {item.landlordDetails.phone}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <span>{item.agentDetails.name}</span>
                  <br />
                  <span>Email: {item.agentDetails.email}</span>
                  <br />
                  <span>Phone No: {item.agentDetails.phone}</span>
                </div>
              </TableCell>
              <TableCell className="text-foreground">
                {item.currentRent}
              </TableCell>
              <TableCell className="text-foreground">
                {item.leaseDuration}
              </TableCell>
              <TableCell className="text-foreground">
                {item.contractExpiry}
              </TableCell>

              <TableCell className="align-middle">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <EllipsisVertical className="cursor-pointer" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="p-2">
                    <DropdownMenuItem className={`cursor-pointer capitalize`}>
                      <Key /> Key Release
                    </DropdownMenuItem>
                    <DropdownMenuItem className={`cursor-pointer capitalize`}>
                      <AgreementIcon />  Agreement
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
