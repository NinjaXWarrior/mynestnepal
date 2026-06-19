import AnimatedRadar from '@/app/(zoho)/Rotate'
import Button from '@/components/reusables/Button'
import React from 'react'

export default function FullDegree() {
  return (
    <div >
      <div className="max-h-[35vh] md:max-h-[45vh] lg:max-h-[65vh] 2xl:max-h-[75vh]  overflow-hidden flex justify-center items-center relative">
        <AnimatedRadar/>
      </div>

      <div className="py-10 pb-0 sm:pb-10 text-center ">
        <h2 className="text-[32px]! flex flex-col mb-4 lg:text-[48px]! text-[#0067FF]!">
          <span>Within a Neet 360° View </span>      
          <span className="text-[20px]! lg:text-[30px]! text-[#0067FF]!">Everything Your Business Needs</span>
          </h2>
        <div className="flex gap-4 justify-center items-center">
            <Button className="bg-[#0067FF] text-white mt-4 sm:mt-8">
                Whatsapp Now
            </Button>
            <Button className="border bg-[#000000] text-[#ffffff] mt-4 sm:mt-8">
                See Pricing
            </Button>
        </div>
      </div>
    </div>
  )
}
