import { UploadIcon } from "@/app/utils/Icons";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

function RepairRequestForm() {
  return (
    <div className="bg-white p-7 rounded-[20px] flex-1 space-y-3">
      <h1 className="text-2xl font-semibold text-primary-500 text-center">
        Submit a Repair Request
      </h1>
      <div className="space-y-3">
        <div className="border border-neutral-40  rounded-lg py-1.5 px-3">
          <label
            htmlFor="issue"
            className="block text-xs text-neutral-500  mb-1"
          >
            Problem Address
          </label>
          <input
            id="issue"
            className="w-full text-neutral-900 font-medium py-1 text-sm focus:outline-none"
            defaultValue={"Demo Text"}
          ></input>
        </div>
        <div className="border border-neutral-40  rounded-lg py-1.5 px-3">
          <label
            htmlFor="issue"
            className="block text-xs text-neutral-500  mb-1"
          >
            Problem Description
          </label>
          <textarea
            id="issue"
            className="w-full text-neutral-900 font-medium py-1 text-sm focus:outline-none"
            defaultValue={"Demo Text...."}
          ></textarea>
        </div>
      </div>
      <div className="space-y-3">
        <h5 className="text-neutral-900 font-medium">Attach Photos</h5>
        <div className="flex gap-3">
          <div className="w-14 h-14 rounded-md border  border-neutral-100 flex items-center justify-center cursor-pointer">
            <UploadIcon className="text-neutral-100 size-7" />
          </div>
          <Image
            className="w-14 h-14 rounded-md object-cover"
            src="/assets/images/room-3.jpg"
            alt="property image"
            width={50}
            height={50}
          />
          <Image
            className="w-14 h-14 rounded-md object-cover"
            src="/assets/images/room-2.jpg"
            alt="property image"
            width={50}
            height={50}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button className="flex-1 bg_gradient h-12">
            Submit Repair Request
          </Button>
        </div>
      </div>
    </div>
  );
}

export default RepairRequestForm;
