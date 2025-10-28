"use client";
import { MenuItem } from "@/app/utils/type";
import React, { ReactNode } from "react";
import "../../globals.css";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";

interface DashboardLayoutProps {
  children: ReactNode;
  menuItems: MenuItem[];
  activeItem: string;
  onItemClick: (id: string) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = () => {
  return (
    <div
      className="flex gap-6 
         bg-gray-100 p-6"
    >
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
          <TopHeader>
        <div className="flex items-center">
          <div className="relative mr-4">
            <h3 className="text-black font-semibold text-2xl mb-0.5">
              Welcome, Rownok
            </h3>
            <p className="text-neutral-500 text-base leading-[150%]">
              You have 2 new rental offers to explore.
            </p>
          </div>
        </div>
      </TopHeader>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6">
          {/* {children} */}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
