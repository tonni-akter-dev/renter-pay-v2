"use client";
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


const requestTableData = [
    {
        id: "1",
        address: "987 Birch Boulevard",
        monthlyRent: "$450/week",
        appliedDate: "8 Aug, 2025 10:00 AM",
        inspectionType: "In-person",
        status: "Pending",
        statusText: "Pending",
    },
    {
        id: "2",
        address: "456 Oak Avenue",
        monthlyRent: "$450/week",
        appliedDate: "8 Aug, 2025 10:00 AM",
        inspectionType: "AR",
        status: "Assign",
        statusText: "Assign",
    },
    {
        id: "3",
        address: "123 Elm Street",
        monthlyRent: "$450/week",
        appliedDate: "8 Aug, 2025 10:00 AM",
        inspectionType: "In-person",
        status: "inprogress",
        statusText: "In Progress",
    },
];

const RequestTable = () => {
    return (
        <Table className="bg-white p-2 rounded-xl px-4">
            <TableHeader className="bg-[#F6F6F6] h-12">
                <TableRow>
                    <TableHead>Issue Title</TableHead>
                    <TableHead>Request Type</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>status</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requestTableData.map((invoice) => (
                    <TableRow
                        key={invoice.id}
                        className="h-14 text-neutral-500 text-sm hover:bg-neutral-20/80"
                    >
                        <TableCell className="font-medium text-black text-base ">{invoice.address}</TableCell>
                        <TableCell>{invoice.monthlyRent}</TableCell>
                        <TableCell>{invoice.appliedDate}</TableCell>
                        <TableCell>
                            <Badge status={invoice.status}>{invoice.statusText}</Badge>
                        </TableCell>

                        <TableCell>
                            <div className="flex gap-2  items-center justify-center">
                                <Button variant="btn_gradient" size="gradient">
                                  View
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
    )
}

export default RequestTable