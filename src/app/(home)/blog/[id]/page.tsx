import Container from "@/components/shared/Container";
import React from "react";
import Image from "next/image";
import penImg from "@/../public/assets/header-pen-hpara.png";
import blogdetails from "@/../public/blogdetails.png";
import Breadcrumbs from "@/components/shared/Breadcrumbs";

const BlogDetails = ({ }) => {
  const breadcrumbBlogDetails = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "BlogDetails", href: "/blog/1", isActive: true },
  ];

  return (
    <div>
      <Breadcrumbs items={breadcrumbBlogDetails} />
      <Container>
        <div>
          <h2 className="text-4xl font-semibold text-black text-center mt-8">
            How to Request Maintenance Properly
          </h2>
          <p className="text-center font-medium text-base text-neutral-500">
            Learn how to report issues clearly for faster, smoother repairs.
          </p>
          <div className=" text-neutral-900 flex gap-2 justify-center mt-3">
            <Image src={penImg} alt="pen" />
            <span>By RenterPay Team</span>
          </div>

          <Image
            className="rounded-lg mt-8 mb-5 w-full h-[547px]"
            src={blogdetails}
            alt="Swans on a lake"
            width={100}
            height={547}
          />

          <div className="flex justify-between text-[#7A8699]">
            <p>10 Oct, 2025</p>
            <p>2 min read</p>
          </div>
          <div>
            <div>
              <h2 className="font-semibold text-xl text-black mt-5">
                Keeping Your Home in Top Shape
              </h2>
              <p className=" font-medium text-base text-neutral-500">
                Keeping your rental home in good condition is a shared
                responsibility between you and your landlord. Things can go wrong
                — a dripping tap, a flickering light, or an air conditioner that
                stops working in the middle of summer. The key to solving these
                issues quickly and smoothly is knowing how to request maintenance
                the right way. When you use the proper process, it not only
                ensures that your issue gets resolved faster but also protects
                your rights as a tenant and helps maintain a positive relationship
                with your landlord and service vendors.
              </p>
            </div>
            <h2 className="font-semibold text-xl text-black mt-4">1. Use the Official Channel</h2>
            <p className="font-medium text-base text-neutral-500">
              Always submit your maintenance request through the RenterPay app or
              your landlord’s official portal — not through personal calls or text
              messages. Submitting through the app creates a digital record of
              your request, including the time, date, and description of the
              problem. This record protects you in case of disputes and ensures
              nothing is overlooked. It also allows the landlord to assign a
              verified service vendor through the system, making the process
              transparent and trackable. 💡 Pro Tip: Avoid reporting maintenance
              issues verbally unless it’s an emergency. Written requests are
              easier to track and manage for everyone involved.
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">2. Be Clear and Specific</h2>
            <p className="font-medium text-base text-neutral-500">
              A vague message like “The tap isn’t working” doesn’t give much
              information. The more detailed you are, the faster your issue can be
              resolved. For example, write: “The kitchen tap has been leaking
              continuously for two days, and water is pooling near the sink
              cabinet.” Add photos or short videos directly through the RenterPay
              app to show the issue visually. This helps the vendor prepare before
              arriving — saving time, tools, and follow-up visits. 💡 Pro Tip:
              Mention exactly where the problem is, how long it’s been happening,
              and if it’s affecting other areas (e.g., “leak is spreading to the
              floor” or “AC not cooling the living room”).
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">3. Know What Counts as Urgent</h2>
            <p className="font-medium text-base text-neutral-500">
              Not every maintenance issue is an emergency — but when it is,
              knowing how to report it correctly can make a big difference.
              Emergency issues include: Gas leaks or smell of gas Major water
              leaks or flooding Electrical faults or sparks Broken locks or doors
              that affect security No water, power, or heating in extreme weather
              For these, contact your landlord immediately through the RenterPay
              emergency channel or call emergency maintenance if available. For
              non-urgent issues like a dripping tap, noisy fan, or loose cupboard
              hinge, you can submit a normal maintenance request and choose a
              suitable service time. 💡 Pro Tip: Label your request correctly —
              “Urgent” or “Routine.” This helps vendors prioritize and manage
              tasks efficiently.
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">4. Track the Progress</h2>
            <p className="font-medium text-base text-neutral-500">
              Once your request is submitted, the RenterPay app automatically
              updates you on every stage — from “Request Received” → “Vendor
              Assigned” → “In Progress” → “Completed.” You can also communicate
              with the vendor through in-app messaging if you need to adjust the
              appointment time or provide additional details. After the job is
              done, you’ll receive a completion notification asking you to confirm
              the service. Reviewing the work ensures accountability and helps
              maintain quality service standards on the platform. 💡 Pro Tip: If
              the issue reoccurs after repair, reopen the same request instead of
              submitting a new one — this helps maintain continuity and service
              history.
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">5. Keep Communication Friendly</h2>
            <p className="font-medium text-base text-neutral-500">
              Even though maintenance issues can be frustrating, always maintain
              polite and respectful communication with your landlord and service
              vendors. A friendly tone goes a long way in ensuring your requests
              are handled quickly and positively. Avoid placing blame or using
              harsh language — simply describe the problem and follow up if
              there’s a delay. Remember, both you and your landlord want the
              property in good condition. 💡 Pro Tip: Thank your vendor or
              landlord after a successful fix — small gestures build long-term
              trust and cooperation.
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">
              6. Keep Records for Future Reference
            </h2>
            <p className="font-medium text-base text-neutral-500">
              Even though maintenance issues can be frustrating, always maintain
              polite and respectful communication with your landlord and service
              vendors. A friendly tone goes a long way in ensuring your requests
              are handled quickly and positively. Avoid placing blame or using
              harsh language — simply describe the problem and follow up if
              there’s a successful fix — small gestures build long-term trust and
              cooperation.
            </p>
            <h2 className="font-semibold text-xl text-black mt-4">Final Thoughts</h2>
            <p className="font-medium text-base text-neutral-500">
              Requesting maintenance properly is not just about getting things
              fixed — it’s about clear communication, accountability, and
              cooperation. With RenterPay, the process is designed to protect
              everyone involved and ensure your home remains safe, comfortable,
              and well-maintained.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default BlogDetails;
