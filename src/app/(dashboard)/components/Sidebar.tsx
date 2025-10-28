"use client";
import { MenuItem } from "@/app/utils/type";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "/public/assets/logo.png";
import { usePathname } from "next/navigation";
import { useSidebar } from "./SidebarContext";
import collapse from "/public/assets/icons/collapse.png";
import { cn } from "@/lib/utils";
import {
  AgreementIcon,
  ApplicationsIcon,
  DashboardIcon,
  InspectionIcon,
  LogoutIcon,
  MessageIcon,
  PaymentIcon,
  PropertiesIcon,
  RepairsIcon,
  ServicesIcon,
  SupportIcon,
} from "@/app/utils/sidebar-icons";

const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    icon: DashboardIcon,
    path: "/dashboard",
  },
  {
    id: "inspectionRequest",
    name: "Inspection Request",
    icon: InspectionIcon,
    path: "/dashboard/inspection-request",
  },
  {
    id: "applications",
    name: "Applications",
    icon: ApplicationsIcon,
    path: "/dashboard/applications",
  },
  {
    id: "agreement",
    name: "Agreement",
    icon: AgreementIcon,
    path: "/dashboard/agreement",
  },
  {
    id: "active-properties",
    name: "Active Properties",
    icon: PropertiesIcon,
    path: "/dashboard/active-properties",
  },
  {
    id: "payment-management",
    name: "Payment Management",
    icon: PaymentIcon,
    path: "/dashboard/payment-management",
  },
  {
    id: "repairs-maintenance",
    name: "Repairs & Maintenance",
    icon: RepairsIcon,
    path: "/dashboard/repairs-maintenance",
  },
  {
    id: "services",
    name: "Services",
    icon: ServicesIcon,
    path: "/dashboard/services",
  },
  {
    id: "message",
    name: "Message",
    icon: MessageIcon,
    path: "/dashboard/message",
  },
  {
    id: "support",
    name: "Support",
    icon: SupportIcon,
    path: "/dashboard/support",
  },
  {
    id: "logout",
    name: "Logout",
    icon: LogoutIcon,
    path: "/dashboard/settings",
  },
];

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <div className="relative">
      <aside
        className={`${isCollapsed ? "w-[80px]" : "w-[260px]"
          } bg-white text-primary-800 h-fit rounded-[20px] mb-[63px] sticky top-6 z-30 shadow-box transition-all duration-300 ease-in-out overflow-hidden`}
      >
        <div className="pt-6 px-4 flex justify-center items-center">
          {!isCollapsed && (
            <div className="flex items-center justify-between w-full">
              <Link
                href="/"
                className="flex items-center text-lg gap-1  font-bold text-primary-500 transition-opacity duration-300"
              >
                <Image className="h-5 w-6" src={logo} alt="" />
                <span>RenterPay </span>
              </Link>
              <button
                onClick={toggleSidebar}
                className={cn(
                  "w-[30px] h-[30px] bg-white   rounded-full  hover:shadow-xl transition-all duration-200 ease-in-out flex items-center justify-center z-20 hover:bg-primary-50 hover:border-primary-300 group",
                  isCollapsed ? "hidden" : ""
                )}
                aria-label="Toggle sidebar"
              >
                <Image
                  src={collapse}
                  alt="Toggle"
                  width={24}
                  height={24}
                  className={cn(
                    "h-5 w-5 transition-all duration-200 ease-in-out",
                    isCollapsed ? "rotate-180" : ""
                  )}
                />
              </button>
            </div>
          )}

          {isCollapsed && <Image className="h-5 w-6" src={logo} alt="" />}
        </div>
        <nav className="mt-8 px-4">
          <ul>
            {menuItems?.map((item) => (
              <li key={item.id} className="mb-6 relative group">
                <Link
                  href={item.path}
                  className={`w-full flex gap-2 items-center h-10 text-base font-medium px-2.5 py-2 rounded-lg transition-all duration-200 ${pathname === item.path
                    ? "bg_gradient text-white"
                    : "text-primary-800 hover:bg-neutral-20"
                    } ${isCollapsed ? "justify-center" : ""}`}
                  title={isCollapsed ? item.name : ""}
                >
                  <item.icon
                    className=""
                    color={pathname === item.path ? "#fff" : "#3B0225"}
                  />
                  {!isCollapsed && (
                    <span className="transition-opacity duration-300 whitespace-nowrap">
                      {item.name}
                    </span>
                  )}
                </Link>
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-primary-400 text-white px-2 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                    {item.name}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Floating Toggle Button - 50% inside, 50% outside */}
      <button
        onClick={toggleSidebar}
        className={cn(
          "fixed top-11  left-22 w-[30px] h-[30px] bg-white   rounded-full shadow-lg hover:shadow-xl transition-all duration-200 ease-in-out flex items-center justify-center z-50 hover:bg-primary-50 hover:border-primary-300 group",
          isCollapsed ? " " : "hidden"
        )}
        aria-label="Toggle sidebar"
      >
        <Image
          src={collapse}
          alt="Toggle"
          width={24}
          height={24}
          className={cn(
            "h-5 w-5 transition-all duration-200 ease-in-out",
            isCollapsed ? "rotate-180" : ""
          )}
        />
      </button>
    </div>
  );
};

export default Sidebar;
