import { CloseIcon, EyeIcon, FileIcon } from "@/app/utils/Icons";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import React from "react";

function RentAdjustmentNotice() {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <>
      <div className="bg-white p-7 rounded-[15px] flex-1 space-y-3 relative overflow-hidden">
        <span className="bg_gradient absolute left-0 right-0 top-0 h-2"></span>
        <h1 className=" font-semibold text-neutral-500 ">
          Rent Adjustment Notice
        </h1>
        <div className="space-y-4">
          <div className="flex gap-3 items-center">
            <Image
              className="w-10 h-10 rounded-md object-cover"
              src="/assets/images/room-3.jpg"
              alt="property image"
              width={50}
              height={50}
            />
            <div>
              <p className="font-medium">Apt 102 Green Street</p>
            </div>
          </div>

          <div className="text-neutral-500 space-y-2 mt-2">
            <p>Current Rent: $2,000</p>
            <p>New Rent Amount: $2,060</p>
            <p>Effective Date: 10 Sep 2026</p>
          </div>
          <div className="flex items-center justify-center gap-3 mt-2">
            <Button
              variant="outline"
              className=" h-10 w-24"
              onClick={() => setIsOpen(true)}
            >
              <EyeIcon />
              View
            </Button>
            <Button variant={"outline"} className=" h-10 w-24">
              <CloseIcon />
              Reject
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="p-0 bg-transparent border-0  max-w-sm">
          <div className="bg-white p-7 rounded-[15px] flex-1 space-y-3 relative overflow-hidden">
            <span className="bg_gradient absolute left-0 right-0 top-0 h-2"></span>
            <DialogTitle className=" font-semibold text-neutral-500 ">
              Rent Adjustment Notice
            </DialogTitle>
            <div className="space-y-4">
              <div className="flex gap-3 items-center">
                <Image
                  className="w-10 h-10 rounded-md object-cover"
                  src="/assets/images/room-3.jpg"
                  alt="property image"
                  width={50}
                  height={50}
                />
                <div>
                  <p className="font-medium">Apt 102 Green Street</p>
                  <p className="text-primary-500 text-sm">
                    *Eligible for rent adjustment.
                  </p>
                </div>
              </div>

              <div className="text-neutral-500 space-y-2 mt-2">
                <p>Current Rent: $2,000</p>
                <p>Contract Expiry: 10 Sep 2026</p>
              </div>
              <div className="flex items-center justify-center gap-3 mt-2">
                <Button variant="outline" className=" h-10 w-24">
                  <FileIcon />
                  Review
                </Button>
                <Button
                  variant={"outline"}
                  className=" h-10 w-24"
                  onClick={() => setIsOpen(false)}
                >
                  <CloseIcon />
                  Cancel
                </Button>
              </div>
            </div>
          </div>
          <DialogDescription className="sr-only">
            Dialog description
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default RentAdjustmentNotice;
