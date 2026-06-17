import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
function Choose() {
  return (
    <div className="bg-[#F7F7FF] my-14">
      <div className="container mx-auto px-6 xl:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 py-8 lg:py-14">
          <div className=" hidden xl:flex items-center justify-center">
            <Image
              src="/images/optimized/nepal-vps/earth.svg"
              width={482}
              height={482}
              alt="earth"
              className="w-full h-auto max-w-[482px]"
            />
          </div>
          <div>
            <div className="flex flex-col justify-center items-start h-full xl:max-w-xl">
              <h2 className={"font-bold text-[22px] sm:text-4xl sm:leading-[44px] md:leading-[50px] text-[#242424] py-1 " + montserratfont}>Choose your data center for faster load times</h2>
              <p className={"font-normal text-sm sm:text-base md:leading-6 text-[#707070] py-3 " + dmsansfont}>
                We provide unparalleled global reach to our web hosting service
                buyers. We offer superior web hosting solutions with robust data
                centers in the USA, Canada, the United Kingdom, Singapore,
                Australia, and other locations.
              </p>
              <p className={"font-normal text-base md:leading-6 text-[#707070] " + dmsansfont}>
                Get unmatched performance and minimal latency by hosting at a
                data center location closest to your audience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Choose;
