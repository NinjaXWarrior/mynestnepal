import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";
const TrustedCrm = () => {
  return (
    <div className="py-12 ">
      <div className="bg-[#2C77F4] lg:bg-[url('/images/optimized/nepal-crm/trustedbg.png')] bg-cover ">
        <div className="grid grid-cols-1 lg:grid-cols-2 ">
          <div className="hidden lg:flex  items-center justify-end w-full">
            <div className="py-12 flex items-center justify-center ">
              <Image
                src="/images/optimized/nepal-crm/trustedgrid.png"
                width={600}
                height={375}
                alt="trusted"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center items-center py-6 container">
            <div className="text-white space-y-4 sm:space-y-6">
              <div className="space-y-6 lg:max-w-[520px]">
                <h2
                  className={
                    "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[43px] lg:leading-[52px] " +
                    poppinsfont
                  }
                >
                  Your Trusted CRM Partner in Nepal
                </h2>
                <p
                  className={
                    "font-[400] text-sm sm:text-lg leading-6 sm:leading-7 " +
                    poppinsfont
                  }
                >
                  Why work harder when you can streamline your business
                  processes with a powerful workflow automation platform? Get
                  your own CRM with Nest Nepal today.
                </p>
              </div>
              <div className="flex">
                {/* <Link
                  href="#plans"
                  className={
                    "text-[#186BFE] px-4 py-2 bg-white font-[600] text-[14.5px] rounded-md inline-block hover:scale-[1.03] transform duration-300 transition-all ease-in-out " +
                    dmsansfont
                  }
                >
                  View all Zoho products
                </Link> */}
                <Button href="#plans" className="text-[#186BFE] bg-white">
                  View all Zoho products
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedCrm;
