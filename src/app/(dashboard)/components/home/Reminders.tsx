import Image from "next/image";

function Reminders() {
  const reminders = [
    {
      id: 1,
      title: "Lease Renewal Reminder",
      description:
        "Your lease for Harborview Apartments expires soon — renew online to avoid interruption.",
      datetime: "Oct 15, 2025 - 11:30 pm",
    },
    {
      id: 2,
      title: "Service Request Update",
      description:
        "Your maintenance request for “Air Conditioner Repair” is marked as In Progress.",
      datetime: "Oct 19, 2025 - 11:30 pm",
    },
    {
      id: 3,
      title: "Rent Payment",
      description: "Rent for Maple Residency, Unit 04 is due soon.",
      datetime: "Due in 3 days",
    },
  ];
  return (
    <div className="bg-white p-5 rounded-xl">
      <h1 className="text-2xl text-primary-500 font-semibold">Reminders</h1>
      <hr />
      <div className="mt-5 space-y-5 ">
        {reminders.map((reminder) => (
          <ReminderItem key={reminder.id} reminder={reminder} />
        ))}
      </div>
    </div>
  );
}

const ReminderItem = ({
  reminder,
}: {
  reminder: {
    id: number;
    title: string;
    description: string;
    datetime: string;
  };
}) => {
  return (
    <div className="flex gap-3 shadow-box p-3 rounded-[20px] items-center">
      <div className="w-8 flex justify-center items-center">
        <Image
          src={"/assets/icons/message-bell.png"}
          width={30}
          height={24}
          alt="bell icon"
        ></Image>
      </div>
      <div className="flex-1">
        <h2 className="font-medium text-neutral-900">{reminder.title}</h2>
        <p className="text-neutral-500 text-xs">{reminder.description}</p>
        <p className="text-primary-500 font-medium mt-2 text-sm">
          {reminder.datetime}
        </p>
      </div>
    </div>
  );
};

export default Reminders;
