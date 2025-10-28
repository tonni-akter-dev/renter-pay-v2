import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { UploadIcon } from "lucide-react";
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

interface RepairRequestDialogProps {
    isOpen: boolean;
    onClose: () => void;
}

const RepairRequestDialog = ({ isOpen, onClose }: RepairRequestDialogProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] w-[600px]">
                <DialogHeader>
                    <DialogTitle className="">Repair Request</DialogTitle>
                    <DialogDescription className="text-sm text-black ">
                        You can request a repair here
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4 border-t border-[#F2F2F2]">
                    <div className="space-y-4">

                        <div>
                            <div className='border border-neutral-40 bg-neutral-20 rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
                                <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                                    Issue Title
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Issue Title"
                                    className="w-full focus:outline-none text-black text-base font-medium"
                                />
                            </div>
                            <div className="mt-4 h-[174px] border border-neutral-40  bg-neutral-20 rounded-lg py-1.5 px-3">
                                <label
                                    htmlFor="issue"
                                    className="block text-xs text-neutral-500  mb-1"
                                >
                                    Problem Description
                                </label>
                                <textarea
                                    id="issue"
                                    placeholder="Description"
                                    className="w-full h-[160px] text-neutral-900 font-medium py-1 text-sm focus:outline-none"
                                    defaultValue={""}
                                ></textarea>
                            </div>

                        </div>
                        <RadioGroup defaultValue="urgent" className="flex">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="urgent" id="urgent" />
                                <label htmlFor="urgent" className="text-sm text-neutral-500">
                                    Urgent
                                </label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="non-urgent" id="non-urgent" />
                                <label htmlFor="non-urgent" className="text-sm text-neutral-500">
                                    Non-Urgent
                                </label>
                            </div>
                        </RadioGroup>
                        {/* photo */}
                        <div>
                            <p className="text-black font-semibold text-base mb-3">Attach Photos</p>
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
                        </div>

                        <div>
                            <p className="text-[#0A0D14] font-medium text-base mb-3">Date and Time:</p>

                            <div className='border border-neutral-40 rounded-lg px-4 py-1.5 min-h-[54px]'>
                                <label htmlFor="preferredDate" className="block text-neutral-500 text-xs font-medium">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    id="preferredDate"
                                    name="preferredDate"

                                    className="w-full focus:outline-none text-neutral-500 text-base font-medium"
                                />
                            </div>

                        </div>
                        {/* time */}
                        <div  className="flex items-center">
                            <Checkbox
                                className="data-[state=checked]:bg-primary-500 data-[state=checked]:border-primary-500"
                                id={typedKey}
                                checked={propertyTypes[typedKey]}
                                onCheckedChange={() => onHandlePropertyTypeChange(typedKey)}
                            />
                            <label
                                htmlFor={typedKey}
                                className="ml-3 text-base font-medium text-black cursor-pointer select-none"
                            >
                                {label}
                            </label>
                        </div>


                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant="btn_gradient" onClick={onClose}>
                        Submit Now
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default RepairRequestDialog;