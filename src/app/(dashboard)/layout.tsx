// app/layout.tsx
import "../globals.css";
import { Inter } from "next/font/google";
import Sidebar from "./components/Sidebar";
import { SidebarProvider } from "./components/SidebarContext";
import MainContent from "./components/MainContent";
// import TopHeader from "../components/TopHeader";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Dashboard",
  description: "Admin Dashboard Application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SidebarProvider>
          <div className="flex gap-6  p-6 bg-primary-bg border">
            <Sidebar />
            <MainContent>{children}</MainContent>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}
