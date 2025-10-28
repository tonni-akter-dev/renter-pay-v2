"use client";
import React, { useState } from "react";
import notification from "../../../../public/assets/icons/notification.svg";
import profile from "../../../../public/assets/profile.png";
import Image from "next/image";
import NotificationPanel from "./NotificationPanel"; // Imp

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import { CircleUser, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoutIcon } from "@/app/utils/sidebar-icons";

//ort the new component

const TopHeader = ({ children }: { children: React.ReactNode }) => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const pathname = usePathname();

  const handleNotificationClick = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  return (
    <header
      className={cn(
        "bg-white rounded-[20px] border-b border-gray-200 px-7 py-4   z-50"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        {children}
        <div className="flex items-center relative">
          <button
            className="mr-4 shadow-btn2 relative text-gray-600 hover:text-gray-900 focus:outline-none p-2 border border-[#E9E9E9] rounded-md"
            onClick={handleNotificationClick}
          >
            <Image src={notification} alt="Notification" />
            <span className="absolute top-2.5 right-2 h-2 w-2 bg-[#FF4D5E] rounded-full"></span>
          </button>
          <div className="mr-3">
            <h4 className="text-base font-medium text-[#1D1E25]">
              Rownok
            </h4>
            <p className="text-[#9BAFA4] text-sm leading-[21px]">
              @rownok
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button>
                <Image src={profile} alt="Profile" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-2">
              <DropdownMenuItem
                className={`cursor-pointer capitalize text-neutral-900  ${pathname.includes("/dashboard/profile")
                    ? "bg_gradient text-white font-medium  !hover:text-white "
                    : ""
                  }`}
              >
                <Link
                  href="/dashboard/profile"
                  className="flex items-center gap-2"
                >
                  <CircleUser
                    className={cn(
                      ` text-neutral-900 ${pathname.includes("/dashboard/profile")
                        ? " text-white "
                        : ""
                      }`
                    )}
                  />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                className={`cursor-pointer capitalize  text-neutral-900 ${pathname.includes("/dashboard/settings")
                    ? "bg_gradient text-white font-medium !hover:text-white "
                    : ""
                  }`}
              >
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-2"
                >
                  <Settings
                    className={` text-neutral-900 ${pathname.includes("/dashboard/settings")
                        ? " text-white "
                        : ""
                      }`}
                  />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LogoutIcon color="#171717" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {isNotificationOpen && (
        <NotificationPanel onClose={handleNotificationClick} />
      )}
    </header>
  );
};

export default TopHeader;
