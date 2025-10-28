"use client";

import ContactLandLord from "../components/home/ContactLandLord";
import Filter from "../components/home/Filter";
import PaymentHistory from "../components/home/PaymentHistory";
import PropertyDetailsCard from "../components/home/PropertyDetailsCard";
import QuickActions from "../components/home/QuickActions";
import Reminders from "../components/home/Reminders";
import RentAdjustmentNotice from "../components/home/RentAdjustmentNotice";
import RepairRequestForm from "../components/home/RepairRequestForm";
import StatCards from "../components/home/StatCards";
import TopHeader from "../components/TopHeader";

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-4">
      <TopHeader>
        <div className="flex items-center">
          <div className="relative mr-4">
            <h3 className="text-black font-semibold text-2xl mb-0.5">
              Welcome, Rownok
            </h3>
            <p className="text-neutral-500 text-base leading-[150%]">
              You have 2 new rental offers to explore.
            </p>
          </div>
        </div>
      </TopHeader>
      <Filter />
      <StatCards />
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <PropertyDetailsCard />
          <div className="flex flex-col sm:flex-row  space-x-4 ">
            <RepairRequestForm />
            <ContactLandLord />
          </div>
          <PaymentHistory />
        </div>
        <div className="col-span-12 lg:col-span-4  rounded-3xl space-y-4">
          <Reminders />
          <RentAdjustmentNotice />
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
