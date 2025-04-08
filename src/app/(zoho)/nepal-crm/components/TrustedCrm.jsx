import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const TrustedCrm = () => {
  return (
    <div className="py-12">
      <div className="bg-[url('/images/nepal-crm/trustedbg.png')] bg-cover ">
        <div className="grid grid-cols-1 md:grid-cols-2 ">
          <div className="hidden lg:flex  items-center justify-end w-full">
            <div className="py-12 flex items-center justify-center ">
              <Image
                src="/images/nepal-crm/trustedgrid.png"
                width={600}
                height={375}
                alt="trusted"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center items-center py-6">
            <div className="text-white space-y-6">
              <div className="space-y-6 max-w-[520px]">
                <h1
                  className={
                    "font-[700] text-[43px] leading-[52px] " + poppinsfont
                  }
                >
                   Your Trusted CRM Partner in Nepal
                </h1>
                <p className={"font-[400] text-lg leading-7 " + poppinsfont}>
                  Why work harder when you can streamline your business
                  processes with a powerful workflow automation platform? Get
                  your own CRM with Nest Nepal today.
                </p>
              </div>
              <div>
                <button
                  className={
                    "text-[#186BFE] px-4 py-2 bg-white font-[600]  text-base rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                    dmsansfont
                  }
                >
                  View all Zoho products
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedCrm;
