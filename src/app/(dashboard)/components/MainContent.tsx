"use client";
import React from "react";

interface MainContentProps {
  children: React.ReactNode;
}

const MainContent: React.FC<MainContentProps> = ({ children }) => {
  return <main className="bg-primary-bg w-full ">{children}</main>;
};

export default MainContent;
