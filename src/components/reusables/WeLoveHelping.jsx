import Image from "next/image";
import Link from "next/link";

function WeLoveHelping() {
  return (
    <div className="bg-[#EEE4D6]">
      <div className="container flex item-center justify-center overflow-hidden w-full">
        <div className=" flex item-center justify-center w-full">
          <div className="lg:flex items-end hidden">
            <Image
              className="-mt-10"
              src="/images/web-hosting/support.svg"
              alt="hosting in nepal"
              height={350}
              width={350}
            />
          </div>
          <div className="flex items-center justify-center lg:ms-20 py-10">
            <div className="flex-column">
              <h2 className="font-[700] text-[40px] lg:text-[46px] leading-[54px] text-[#1D2A3B] max-w-[700px]">
                Our hosting support team is always available to help.
              </h2>
              <div className="font-[500] text-[16px] leading-[25.5px] pt-6 max-w-[775px] text-[#2A2A2A]">
                We will never sell you something you do not need, and all
                consultants are also support technicians so will be able to
                understand your requirements and explain your options.
              </div>
              <Link href="/contact">
                <div className="flex items-center justify-center w-[240px] h-[55px] text-center bg-[#000000] text-[#FFFFFF] mt-10 rounded-[4px] hover:scale-[1.03] duration-300 transition-all ease-in-out">
                  Contact Now
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeLoveHelping;
