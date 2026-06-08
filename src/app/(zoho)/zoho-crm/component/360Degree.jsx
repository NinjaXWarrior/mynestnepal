import AnimatedRadar from '@/app/(zoho)/Rotate'
import Button from '@/components/reusables/Button'
import React from 'react'

export default function FullDegree() {
  return (
    <div >
      <div className="max-h-[65vh] overflow-hidden flex justify-center items-center relative">
        <AnimatedRadar/>
      </div>

      <div className="py-10 text-center ">
        <h2 className="lg:text-[30px]! text-[#0067FF]!">Everything Your Business Needs     <br />  <span className="lg:text-[56px]! text-[#0067FF]!">Within a Neet 360° View</span></h2>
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
