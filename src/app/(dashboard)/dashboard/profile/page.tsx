"use client";
import TopHeader from "../../components/TopHeader";
import profile from "../../../../../public/assets/profile.png";
import Image from "next/image";
import { UploadIconRound } from "@/app/utils/Icons";
import { CircleUser, SquarePen } from "lucide-react";
import Input from "@/components/form/Input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/Button";

function Page() {
  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center">
          <h3 className="text-black font-semibold text-2xl mb-0.5">
            Tenant Profile
          </h3>
        </div>
      </TopHeader>{" "}
      <div className="p-7 bg-white rounded-2xl space-y-4">
        <h1 className="font-semibold text-lg text-neutral-500">
          Profile Information
        </h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image src={profile} alt="Profile" className="h-16 w-16" />
            <span className="w-8 flex items-center justify-center aspect-square rounded-full bg-white absolute -bottom-3 left-4">
              <UploadIconRound />
            </span>
          </div>
          <div>
            <p className="font-medium">Mehbubur Rownak</p>
            <p className="text-neutral-500">Tenant</p>
          </div>
        </div>
      </div>
      <div className="p-7 bg-white rounded-2xl space-y-4">
        <div className="flex items-center justify-between ">
          <h1 className="font-semibold text-lg text-neutral-500">
            Personal Details
          </h1>
          <Button className="bg_gradient">
            <SquarePen />
            Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-5">
          <Input
            label="First Name"
            defaultValue="Mehbubur"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Last Name"
            defaultValue="Rownak"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Email Address"
            defaultValue="Rownok@gmail.com"
            onChange={() => {
              //
            }}
          />
          <Input
            label="phone"
            defaultValue="+8801765432109"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Password"
            defaultValue="********"
            onChange={() => {
              //
            }}
            type="password"
          />
        </div>
      </div>
      <div className="p-7 bg-white rounded-2xl space-y-4">
        <div className="flex items-center justify-between ">
          <h1 className="font-semibold text-lg text-neutral-500">
            Property Preferences
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-5">
          <Input
            label="Weekly Rent"
            defaultValue="$500"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Preferred Suburbs"
            defaultValue="Thana Council Para Chuadanga"
            onChange={() => {
              //
            }}
          />
          <Input
            containerClassName="col-span-2"
            label="Amount"
            defaultValue="$300"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Bedroom"
            defaultValue="3"
            onChange={() => {
              //
            }}
          />
          <Input
            label="Bathroom"
            defaultValue="2"
            onChange={() => {
              //
            }}
          />
          <div className="flex items-center gap-12 col-span-2">
            <div className="flex items-center gap-3 ">
              <Checkbox id="terms" defaultChecked />
              <label htmlFor="terms" className="font-semibold">
                Pets{" "}
              </label>
            </div>
            <div className="flex items-center gap-3 ">
              <Checkbox id="terms" />
              <label htmlFor="terms" className="font-semibold">
                Parking{" "}
              </label>
            </div>
          </div>
          <div className="flex items-center gap-12">
            <Button className="bg_gradient  mt-2">
              <CircleUser />
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
