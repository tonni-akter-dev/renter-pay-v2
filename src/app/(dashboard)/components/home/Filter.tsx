import DateFilter from "@/components/form/DateFilter";

function Filter() {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-2xl">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <DateFilter />
    </div>
  );
}

export default Filter;
