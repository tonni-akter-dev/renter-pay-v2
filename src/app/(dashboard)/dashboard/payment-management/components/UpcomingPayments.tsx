// app/components/UpcomingPayments.js

import { Switch } from "@/components/ui/switch";
import Image from "next/image";

const UpcomingPayments = () => {
    return (
        // Main container to center the card on the page
        <main className="bg-white rounded-2xl  w-full   p-7">
            {/* The card container */}
            <div className="  overflow-hidden">
                {/* Header Section: Title and Status */}
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-primary-500">Property Details</h2>
                    <div className="shadow-button py-3.5 px-3 rounded-[12px] flex items-center gap-4">
                        <p className="text-black text-base font-medium">Status</p>
                        <span className="bg-warning-50 text-warning-600 text-sm px-3 py-1 rounded-full">Pending</span>
                    </div>
                </div>

                {/* Image Gallery */}
                <div className="flex gap-2 mt-4">
                    <Image width={100} height={80} src="https://picsum.photos/seed/house1/150/100.jpg" alt="Property view 1" className="object-cover rounded-lg" />
                    <Image width={100} height={80} src="https://picsum.photos/seed/house2/150/100.jpg" alt="Property view 2" className="object-cover rounded-lg" />
                    <Image width={100} height={80} src="https://picsum.photos/seed/house3/150/100.jpg" alt="Property view 3" className="object-cover rounded-lg" />
                </div>

                {/* Details Section */}
                <div className="">
                    <div className="flex gap-1 mt-3">
                        <span className="text-base font-medium text-neutral-500">Address</span>
                        <span className="text-base font-medium text-black">987 Birch Boulevard</span>
                    </div>
                    <div className="flex justify-between mb-[30px] mt-3">
                        <div className="flex gap-1 ">
                            <span className="text-base font-medium text-neutral-500">Payment Date</span>
                            <span className="text-base font-medium text-black">2 July, 2025</span>
                        </div>
                        <div className="flex gap-1 ">
                            <span className="text-base font-medium text-neutral-500">Monthly Rent</span>
                            <span className="text-base font-medium text-black">$450</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-700">Auto Pay</span>
                            <Switch defaultChecked />
                        </div>
                    </div>
                </div>
                    <button className="bg_gradient text-primary-50 w-[160px] h-10 rounded-[6px]  transition-colors duration-200">Pay Now</button>
                  
            </div>
        </main>
    );
};

export default UpcomingPayments;
