import Image from "next/image";

function StatCards() {
  const stats = [
    {
      title: "Total Rent Paid",
      icon: "/assets/icons/money.png",
      value: "$6,600",
      id: 1,
    },
    {
      title: "Inspection Request",
      icon: "/assets/icons/clipboard.png",
      value: "6",
      id: 2,
    },
    {
      title: "Applications Submitted ",
      icon: "/assets/icons/file-check.png",
      value: "4",
      id: 3,
    },
    {
      title: "Repair Request",
      icon: "/assets/icons/repair.png",
      value: "$6,600",
      id: 4,
    },
  ];

  return (
    <div className="grid grid-cols-2 2xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white p-6 rounded-3xl flex items-start gap-4"
        >
          <div>
            <span className="bg-[#FBF5FF] p-3 rounded-full inline-block mb-2">
              <Image src={stat.icon} alt={stat.title} width={24} height={24} />
            </span>
          </div>
          <div className="space-y-3">
            <p className="text-base font-medium">{stat.title}</p>
            <h2 className="text-3xl font-semibold">{stat.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatCards;
