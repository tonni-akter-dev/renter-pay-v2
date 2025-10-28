import { Button } from "@/components/ui/Button";
import Image from "next/image";

function QuickActions() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl">
        <h1 className="text-lg font-semibold text-primary-500">
          Quick Actions
        </h1>
      </div>
      <div className=" rounded-[20px] bg-white space-y-4 p-7 ">
        <div className="flex items-center gap-4">
          <Image
            src={"/assets/icons/ar-vr.png"}
            width={40}
            height={40}
            alt="3d icon"
            className="h-10 w-10"
          />
          <h3 className="font-semibold text-lg">AR View Options</h3>
        </div>
        <p className="text-sm text-neutral-500 leading-loose">
          Bring your future home to life with Augmented Reality. Place 3D models
          of rooms or furniture inside your real environment using your phone’s
          camera. Explore how the property fits into your lifestyle before you
          move in.
        </p>
        <h4 className="font-medium">Key Features:</h4>
        <ul className="text-neutral-500 list-disc  space-y-1 mb-4 text-sm pl-6">
          <li>
            360° AR Room Tour – walk through the property with your phone.
          </li>
          <li>
            Furniture Placement – try out virtual furniture inside the space.
          </li>
          <li>
            Indoor/Outdoor View – toggle between interior and exterior AR views.
          </li>
          <li>Zoom & Rotate – examine details from every angle.</li>
        </ul>

        <Button className="bg_gradient w-full h-12 mt-3">Launch AR View</Button>
      </div>
    </div>
  );
}

export default QuickActions;
