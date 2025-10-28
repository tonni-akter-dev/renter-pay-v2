// app/layout.tsx
import Sidebar from "../(dashboard)/components/Sidebar";
import "../../globals.css";
import { Inter } from "next/font/google";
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
        <div
          className="flex gap-6 
         bg-primary-bg p-6 min-h-screen "
        >
          <Sidebar />

          <div className="flex-1 flex flex-col overflow-hidden mt-[96px]">
            <main className="flex-1 bg-primary-bg pt-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
