import { Switch } from "@/components/ui/switch";
import TopHeader from "../../components/TopHeader";

function Page() {
  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center">
          <h3 className="text-black font-semibold text-2xl mb-0.5">Settings</h3>
        </div>
      </TopHeader>{" "}
      <div className="p-7 bg-white rounded-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-xl">Notifications</h2>
            <p className=" text-neutral-500 mt-1 ">
              Stay updated with instant alerts and important reminders right on
              your device.
            </p>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-xl">Dark Mode</h2>
            <p className=" text-neutral-500 mt-1 ">
              Enjoy a sleek, eye-friendly interface with our easy-to-switch dark
              mode.
            </p>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-xl">Auto-Pay Rent</h2>
            <p className=" text-neutral-500 mt-1 ">
              Set up automatic payments and never miss a rent due date again.
            </p>
          </div>
          <Switch defaultChecked />
        </div>
      </div>
    </div>
  );
}

export default Page;
