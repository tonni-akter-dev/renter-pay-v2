"use client";
import TopHeader from "../../components/TopHeader";
import DataTable from "./components/DataTable";
import TabFilter from "./components/TabFilter";

export default function Page() {
  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center">
          <h3 className="text-black font-semibold text-2xl mb-0.5">
            Inspection Request
          </h3>
        </div>
      </TopHeader>
      <TabFilter />
      <DataTable />
    </div>
  );
}
