import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import { Quote } from "lucide-react";

const ZohoMail = () => {
  return (
    <div className="bg-[#FED600]">
      <div className=" relative min-h-[400px] flex flex-col lg:flex-row items-center justify-center  lg:gap-20 px-4 lg:px-0 ">
        <div className="absolute top-0 left-0 xl:flex hidden">
          <Image
            src="/images/optimized/nepal-crm/mail1.png"
            width={120}
            height={224}
            alt="Mail1"
          />
        </div>
        <div className="absolute right-0 bottom-0 xl:flex hidden">
          <Image
            src="/images/optimized/nepal-crm/mail2.png"
            width={200}
            height={224}
            alt="Mail2"
          />
        </div>

        <div className="bg-[#FED600] hidden lg:flex items-center justify-center gap-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute w-full h-full rounded-full border-4 border-[#FFE75B]"></div>
            <div className="w-[70%] h-[70%] rounded-full bg-[#FFFDEB] border-4 border-[#FFE75B]"></div>
          </div>
        </div>

        <div className="relative">
          <div className="space-y-6 container">
            <div className="items-center justify-center flex flex-col max-w-[600px] lg:text-left">
              <div className="absolute -top-7 -left-2 rotate-180">
                <Quote
                  size={28}
                  color="#226DB4"
                  fill="#226DB4"
                  strokeWidth={0}
                />
              </div>
              <p
                className={"font-[400] text-base text-[#404040] " + poppinsfont}
              >
                We are a certified Google Cloud Partner in Nepal, dedicated to
                enabling businesses harness the power of Google Cloud for
                innovation, scalability, and growth.
              </p>
            </div>
            <div className="flex flex-col gap-1 sm:gap-3 items-start">
              <p className="font-bold text-[#000000]">Jayesh Rawal</p>
              <p className="text-[#404040] text-sm">CEO, Torch Bali</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZohoMail;
