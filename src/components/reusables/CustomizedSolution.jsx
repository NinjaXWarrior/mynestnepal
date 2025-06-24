import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

const CustomizedSolution = () => {
  return (
    <div className="my-12 container">
      <div className="bg-gradient-to-r from-[#2548EF] to-[#4566FE] grid grid-cols-1 xl:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-start p-10">
          <div>
            <h2
              className={
                "font-semibold text-[22px] sm:text-4xl md:leading-[60px] text-white py-2 " +
                poppinsfont
              }
            >
              Need a customized solution?
            </h2>
            <p
              className={
                "text-sm sm:text-base leading-6 sm:leading-8 text-white sm:pt-2 sm:pb-4 max-w-[600px] font-[300] " +
                dmsansfont
              }
            >
              Every business has unique needs, and we’re here to help! Whether
              you require tailored hosting configurations, custom cloud
              solutions, or specific integrations, our experts can craft a
              solution that fits your requirements.
            </p>

            <div
              className={
                "my-4 flex gap-6 font-semibold text-sm leading-7 text-center items-center whitespace-nowrap flex-wrap " +
                poppinsfont
              }
            >
              {/* <Link
                href="tel:+977-9815-1111-99"
                aria-label="Call us at +977-9815-1111-99"
                className="text-[14.5px] flex gap-2 text-[#1F1F1F] bg-white rounded-md px-8 py-2 justify-center items-center hover:scale-[1.03] transition-all duration-300 ease-in-out"
              >
                Call us <ArrowRight size={20} />
              </Link> */}
              <Button
                href="tel:+977-9815-1111-99"
                aria-label="Call us at +977-9815-1111-99"
                className="flex justify-center items-center gap-2"
                variant="whitebg"
              >
                Call us <ArrowRight size={20} />
              </Button>
              <div className="min-w-[1px] min-h-[60px] h-full bg-white hidden md:block"></div>
              <div className="min-h-[1px] w-full bg-white block md:hidden"></div>
              <div className="flex flex-col items-start justify-center text-white font-[400]">
                <div className="flex items-center justify-start gap-1.5">
                  <Mail size={16} />
                  support@nestwebhost.com
                </div>
                <div className="flex items-center justify-start gap-1">
                  <Phone size={16} />
                  +977-9815-1111-99
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden xl:flex justify-end items-end ">
          <Image
            src="/images/cloud-hosting/adobeplan/saleschat.png"
            height={361}
            width={760}
            alt="Sales Chat girl"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomizedSolution;
