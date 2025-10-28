import Badge from "@/components/shared/Badge";
import { Button } from "@/components/ui/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function DataTable() {
  const scheduledData = [
    {
      id: "1",
      address: "987 Birch Boulevard",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "In-person",
      status: "Completed",
    },
    {
      id: "2",
      address: "456 Oak Avenue",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "AR",
      status: "Pending",
    },
    {
      id: "3",
      address: "123 Elm Street",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "In-person",
      status: "Completed",
    },
    {
      id: "4",
      address: "654 Cedar Lane",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "In-person",
      status: "Approved",
    },
    {
      id: "5",
      address: "321 Maple Drive",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "In-person",
      status: "Rejected",
    },
    {
      id: "6",
      address: "789 Pine Road",
      monthlyRent: "$450/week",
      scheduledDate: "8 Aug, 2025 10:00 AM",
      inspectionType: "AR",
      status: "Approved",
    },
  ];

  return (
    <div>
      <Table className="bg-white p-2 rounded-xl px-4">
        <TableHeader className="bg-[#F6F6F6] h-12">
          <TableRow>
            <TableHead>Property Address</TableHead>
            <TableHead>Monthly Rent</TableHead>
            <TableHead>Scheduled</TableHead>
            <TableHead>Inspection Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Action</TableHead>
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
              <TableCell>{invoice.scheduledDate}</TableCell>
              <TableCell>{invoice.inspectionType}</TableCell>
              <TableCell>
                <Badge status={invoice.status} />
              </TableCell>
              <TableCell>
                <div className="flex gap-2  items-center justify-end">
                  <Button variant={"outline"}>Cancel</Button>
                  {invoice.status === "Completed" && (
                    <Button variant={"secondary"}>Apply</Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="">
          <TableRow className="">
            <TableCell colSpan={4} className="h-8"></TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

export default DataTable;
