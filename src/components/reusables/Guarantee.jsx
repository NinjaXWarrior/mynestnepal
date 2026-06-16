import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
// import Image from "../CloudflareImage";

const Guarantee = () => {
  return (
    <div className="container">
      <div className="bg-[linear-gradient(93.9deg,_#D9E9FF_0%,_#E8F3FF_95.6%)] rounded-2xl">
        <div className="grid lg:grid-cols-7 gap-6">
          <div className="md:col-span-4 flex flex-col items-start justify-center md:px-10 p-6">
            <p
              className={
                "mb-5 font-semibold leading-4 text-xs text-[#1D4ED8] "
              }
            >
              <span
                role="status"
                aria-label="Guaranteed Reliability badge"
                className="bg-[#DBEAFE] px-3 py-2 leading-4 rounded-md"
              >
                Guaranteed Reliability
              </span>
            </p>
            <h2
              className={`${poppinsfont} font-bold text-[22px] md:text-[32px] lg:text-[42px] sm:leading-[44px] text-[#00050C]`}
            >
              14-day money back guarantee
            </h2>
            <div
              className={`${dmsansfont} font-normal text-sm sm:text-[16px] text-[#00050C] mt-2 max-w-[680px] leading-7`}
            >
              Fully explore the features, performance, and assess our customer
              support. If we do not meet your expectations, ask for a refund &
              we will process it promptly with no questions asked.
            </div>
          </div>
          <div className="col-span-3 hidden lg:flex items-end justify-end w-full">
            <Image
              src="/images/optimized/home/guarantee-girl.png"
              alt="moneyback guarantee"
              width={762}
              height={690}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guarantee;
