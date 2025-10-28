import React from 'react'

import phone from '/public/assets/icons/phone.png';
import location from '/public/assets/icons/location.png';
import email from '/public/assets/icons/email.png';
import www from '/public/assets/icons/www.png';
import contact_round from '/public/assets/contact_round.png';
import Image from 'next/image';

const Contact = () => {
  return (
    <div className='max-w-[1111px] w-full mx-auto mt-5'>
      <div className='text-center'>
        <h1 className='text-h3 font-semibold text-black mb-4'>Get in Touch with Renter Pay</h1>
        <p className='text-base text-neutral-500'>We’re here to answer your questions, help with your property <br /> listings, or guide you through your rental journey.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 mt-[60px] gap-[80px]">

        <div className='relative p-10 rounded-[10px]' style={{ background: " linear-gradient(180deg, #251621 0%, #42233A 100%)" }}>
          <h3 className='text-[#FAFBFB] text-h4 font-semibold mb-4' >Contact Information</h3>
          <p className='text-neutral-50 font-medium text-xl mb-[60px]'>{`Whether you're a landlord, tenant, or servicevendor, we're here to assist and answer any questions you might have.
            Let’s start the conversation!`}</p>


          <div className='flex flex-col gap-6 mb-[36px]'>

            <p className='flex gap-3 text-white text-base font-medium items-center'><Image src={phone} className=' object-contain size-6' alt="" />
              +61 0455 67
            </p>

            <p className='flex gap-3 text-white text-base font-medium items-center'><Image src={email} className=' object-contain w-5 h-4' alt="" />
              <span>info@renterpay.com</span>
            </p>

            <p className='flex gap-3 text-white text-base font-medium items-center'><Image src={www} className=' object-contain size-[22px]' alt="" />
              <span>www.renterpay.com</span>
            </p>
            <p className='flex gap-3 text-white text-base font-medium items-start'><Image src={location} className=' object-contain size-6' alt="" />
              <span>14 Headingley Grove, Strathtulloh VIC 3338; 3702/200 Spencer St, Melbourne VIC 3000; 15 Gertrude St, Lower Templestowe VIC 3107; 32 Caithness Cres, Glen Waverly VIC 3150; 85 Station St, Burwood VIC 3125;</span>
            </p>
          </div>


          {/* img */}
          <Image className='absolute bottom-0 right-0 z-10' src={contact_round} alt="" />
        </div>


        <div className='p-10 rounded-[12px]' style={{ background: 'linear-gradient(270deg, #FAF5FF 0%, #FCF4FF 100%)' }}>
          <h3 className='text-h4 font-semibold text-primary-500 mb-3'>Send Us a Message</h3>
          <p className='text-neutral-500 text-xl  mb-4'>Fill out the form below and our team will get back to you within 24 hours.</p>
          <div className='flex flex-col gap-6'>
            <div className='border border-neutral-40 bg-white rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
              <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                defaultValue={"Rownok"}
                className="w-full focus:outline-none text-black text-base font-medium"
              />
            </div>
            <div className='border border-neutral-40 bg-white rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
              <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                defaultValue={"rownok@gmail.com"}
                className="w-full focus:outline-none text-black text-base font-medium"
              />
            </div>
            <div className='border border-neutral-40 bg-white rounded-lg px-4 py-1.5 min-h-[54px] w-full'>
              <label htmlFor="preferredTime" className="block text-neutral-500 text-xs font-medium">
                Phone *
              </label>
              <input
                type="number"
                id="phone"
                name="phone"
                defaultValue={"+ 880 1234 5678"}
                className="w-full focus:outline-none text-black text-base font-medium"
              />
            </div>
            <div className="border border-neutral-40 bg-white  rounded-lg py-1.5 px-3">
              <label
                htmlFor="issue"
                className="block text-xs text-neutral-500  mb-1"
              >
                Message
              </label>
              <textarea
                id="issue"
                className="w-full text-neutral-900 font-medium py-1 text-sm focus:outline-none"
                defaultValue={"Demo Text...."}
              ></textarea>
            </div>
            <button
              className="shadow-btn4 w-fit border border-primary-500 rounded-md text-sm  text-white py-3.5 px-[51px] hover:bg-transparent   bg_gradient  font-medium transition-all mx-auto"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Contact