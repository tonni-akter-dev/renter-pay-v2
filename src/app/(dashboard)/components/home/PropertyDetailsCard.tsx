import { Switch } from "@/components/ui/switch";
import Image from "next/image";

function PropertyDetailsCard() {
  return (
    <div className="bg-white rounded-[20px] p-7 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-primary-500 font-semibold ">
          Property Details
        </h1>
        <div className="py-2 px-4 rounded-md shadow-box ">
          <div className="flex gap-3 items-center">
            <span className="font-medium">Status:</span>
            <span className="bg-warning-50 px-5 text-sm py-1 rounded-full text-warning-500">
              Pending
            </span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex gap-3">
          <Image
            className="w-[100px] h-20 rounded-md object-cover"
            src="/assets/images/room-1.jpg"
            alt="property image"
            width={100}
            height={80}
          />
          <Image
            className="w-[100px] h-20 rounded-md object-cover"
            src="/assets/images/room-2.jpg"
            alt="property image"
            width={100}
            height={80}
          />
          <Image
            className="w-[100px] h-20 rounded-md object-cover"
            src="/assets/images/room-3.jpg"
            alt="property image"
            width={100}
            height={80}
          />
        </div>
        <p className="font-medium">
          <span className="text-neutral-500">Property Address:</span>{" "}
          <span>987 Birch Boulevard</span>
        </p>
        <div className="flex items-center justify-between mt-2">
          <p className="font-medium">
            <span className="text-neutral-500">Payment Date: </span>{" "}
            <span>2 July, 2025</span>
          </p>
          <p className="font-medium">
            <span className="text-neutral-500">Payment Date: </span>{" "}
            <span>2 July, 2025</span>
          </p>
          <div className="font-medium flex items-center gap-2">
            <span className="text-neutral-500">Auto Pay: </span>{" "}
            <Switch defaultChecked={true} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetailsCard;
