import DateFilter from "@/components/form/DateFilter";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const tableData = [
  {
    id: 1,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
  {
    id: 2,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
  {
    id: 3,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
  {
    id: 4,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
  {
    id: 5,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
  {
    id: 6,
    address: "987 Birch Boulevard",
    payment_date: "2 July,2025",
    amount: "$1200",
    pay_via: "Visa****1234",
  },
];

function PaymentHistory() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl">
        <h1 className="text-lg font-semibold">Payment History</h1>

        <DateFilter />
      </div>
      <div>
        <Table className="bg-white p-2 rounded-xl px-4">
          <TableHeader className="bg-[#F6F6F6] h-12">
            <TableRow>
              <TableHead>Property Address</TableHead>
              <TableHead>Payment date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-right">Pay Via</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((invoice) => (
              <TableRow key={invoice.id} className="h-12 text-neutral-700">
                <TableCell className="font-medium ">
                  {invoice.address}
                </TableCell>
                <TableCell>{invoice.payment_date}</TableCell>
                <TableCell>{invoice.amount}</TableCell>
                <TableCell className="text-right">{invoice.pay_via}</TableCell>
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
    </div>
  );
}

export default PaymentHistory;
