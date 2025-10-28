import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import React from "react";

const data = [
    {
        propertyAddress: "987 Birch Boulevard",
        paymentDate: "$2 July, 2025",
        monthlyRent: "2 years",
        payVia: "Jan 15, 2025",
    },
    {
        propertyAddress: "987 Birch Boulevard",
        paymentDate: "$2 July, 2025",
        monthlyRent: "2 years",
        payVia: "Jan 15, 2025",
    },
    {
        propertyAddress: "987 Birch Boulevard",
        paymentDate: "$2 July, 2025",
        monthlyRent: "2 years",
        payVia: "Jan 15, 2025",
    },
    {
        propertyAddress: "987 Birch Boulevard",
        paymentDate: "$2 July, 2025",
        monthlyRent: "2 years",
        payVia: "Jan 15, 2025",
    },
    {
        propertyAddress: "987 Birch Boulevard",
        paymentDate: "$2 July, 2025",
        monthlyRent: "2 years",
        payVia: "Jan 15, 2025",
    },
];

export default function PaymentOverdueTable() {
    return (
        <div>
            <Table className="bg-white p-2 rounded-xl px-4">
                <TableHeader className="bg-[#F6F6F6] h-12">
                    <TableRow>
                        <TableHead>Property Address</TableHead>
                        <TableHead>Payment Date</TableHead>
                        <TableHead>Monthly Rent</TableHead>
                        <TableHead>Penalty Charge</TableHead>
                        <TableHead className="text-center">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item, index) => (
                        <TableRow key={index} className="h-14 text-neutral-700 hover:bg-neutral-20/80">
                            <TableCell className="text-black font-medium">{item.propertyAddress}</TableCell>
                            <TableCell className="text-foreground">{item.paymentDate}</TableCell>
                            <TableCell className="text-foreground">{item.monthlyRent}</TableCell>
                            <TableCell className="text-foreground">{item.payVia}</TableCell>
                            <TableCell className="text-foreground text-center">
                                <button className="bg_gradient py-2 px-4 rounded-[6px] text-sm text-primary-50 ">Pay Now</button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
