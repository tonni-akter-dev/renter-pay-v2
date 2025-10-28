import Badge from "@/components/shared/Badge";
import { Button } from "@/components/ui/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";

const data = [
  {
    noticeType: "Rent Adjustment Notice",
    propertyAddress: "987 Birch Boulevard",
    landlordDetails: {
      name: "Mehbulur Rahman",
      email: "sufiyan123@gmail.com",
      phone: "+1234567890",
    },
    noticeDate: "Jan 15, 2025",
    currentRent: "$450",
    newRent: "$550",
    effectiveDate: "Jan 15, 2025",
    status: "Completed",
  },
  {
    noticeType: "Agreement Renewal Request",
    propertyAddress: "987 Birch Boulevard",
    landlordDetails: {
      name: "Mehbulur Rahman",
      email: "sufiyan123@gmail.com",
      phone: "+1234567890",
    },
    noticeDate: "Jan 15, 2025",
    currentRent: "$450",
    newRent: "$550",
    effectiveDate: "Jan 15, 2025",
    status: "Rejected",
  },
  {
    noticeType: "Rent Adjustment Notice",
    propertyAddress: "987 Birch Boulevard",
    landlordDetails: {
      name: "Mehbulur Rahman",
      email: "sufiyan123@gmail.com",
      phone: "+1234567890",
    },
    noticeDate: "Jan 15, 2025",
    currentRent: "$450",
    newRent: "$550",
    effectiveDate: "Jan 15, 2025",
    status: "Pending",
  },
];

export default function RenewalTable() {
  return (
    <div>
      <Table className="bg-white p-2 rounded-xl px-4">
        <TableHeader className="bg-[#F6F6F6] h-12">
          <TableRow>
            <TableHead>Notice Type</TableHead>
            <TableHead>Property Address</TableHead>
            <TableHead>Landlord Details</TableHead>
            <TableHead>Notice Date</TableHead>
            <TableHead>Current Rent</TableHead>
            <TableHead>New Rent</TableHead>
            <TableHead>Effective Date</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <TableRow
              key={index}
              className="h-14 text-neutral-700 hover:bg-neutral-20/80"
            >
              <TableCell className="font-medium ">{item.noticeType}</TableCell>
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
              <TableCell className="text-foreground">
                {item.noticeDate}
              </TableCell>
              <TableCell className="text-foreground">
                {item.currentRent}
              </TableCell>
              <TableCell className="text-foreground">{item.newRent}</TableCell>
              <TableCell className="text-foreground">
                {item.effectiveDate}
              </TableCell>
              <TableCell>
                <Badge status={item.status} />
              </TableCell>
              <TableCell>
                <div className="flex gap-2  items-center justify-end">
                  <Button variant={"outline"} className="text-sm">
                    <Eye className="size-4" />
                    View
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
