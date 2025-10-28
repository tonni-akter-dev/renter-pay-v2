import { CallIcon } from "@/app/utils/Icons";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

function ContactLandLord() {
  return (
    <div className="bg-white p-7 rounded-[20px] flex-1 space-y-3">
      <h1 className="text-2xl font-semibold text-primary-500 text-center">
        Contact Land Lord
      </h1>
      <div className="space-y-4">
        <h5 className="text-neutral-500 font-medium">LandLord Details</h5>
        <div className="flex gap-3">
          <Image
            className="w-10 h-10 rounded-md object-cover"
            src="/assets/images/room-3.jpg"
            alt="property image"
            width={50}
            height={50}
          />
          <div>
            <p className="font-medium">Rownok Mahbub</p>
            <p className="text-neutral-500 text-xs">+233844423443334</p>
          </div>
        </div>
        <p className="text-neutral-500 text-sm line-clamp-3">
          A landlord is an individual or entity that owns property and rents it
          out to tenants. They are responsible for maintaining the property,
          ensuring it is safe and habitable, and addressing any issues that may
          arise during the tenancy. Landlords often set the terms of the lease,
          including rent amount and duration, and may also handle tenant
          applications and screenings. Good landlords foster positive
          relationships with their tenants, ensuring clear communication and
          prompt responses to concerns.
        </p>
        <div>
          <p className="text-neutral-70 ">Lease Duration</p>
          <p className="font-medium">23 Aug 2025</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Button variant="outline" className="flex-1">
            <CallIcon />
            Call Now
          </Button>
          <Button variant={"outline"} className="flex-1">
            <Image
              src={"/assets/icons/conversation.png"}
              alt="chat icon"
              width={16}
              height={16}
            />
            Chat
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ContactLandLord;
