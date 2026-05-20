import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="relative my-12">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pb-12">
          <h2
            className={
              "font-bold text-[22px] sm:text-3xl lg:text-4xl leading-[44px] lg:leading-[50px] text-[#242424] text-center max-w-4xl " +
              montserratfont
            }
          >
            Why Choose Our Office LTSC plan?
          </h2>
          <h3
            className={
              "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] " +
              poppinsfont
            }
          >
            Enjoy the following features with our Microsoft LTSC plans.
          </h3>
        </div>
        <div className="grid gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 ">
            <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-white shadow-[0px_4px_21px_0px_#00000014] ">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg lg:text-xl text-black " + poppinsfont
                  }
                >
                  One-Time Purchase
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-[16px] leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Pay once and use forever without any additional subscriptions
                </p>
              </div>
              <div className="max-h-[400px]">
                <Image
                  src="/images/optimized/microsoft-ltsc/grid1.png"
                  alt="One-Time Purchase"
                  width={1000}
                  height={400}
                  className="object-cover max-h-[400px] rounded-b-xl w-full "
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between rounded-xl bg-white shadow-[0px_4px_21px_0px_#00000014]">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg lg:text-xl text-black " + poppinsfont
                  }
                >
                  Classic Office Applications
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-[16px] leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Consists of all the essential Office Applications, including
                  Word, Excel, and more.
                </p>
              </div>
              <div className="max-h-[400px] rounded-xl flex justify-center">
                <Image
                  src="/images/optimized/microsoft-ltsc/grid2.png"
                  alt=" Classic Office Applications"
                  width={1100}
                  height={1200}
                  className="object-cover max-h-[400px] rounded-b-xl"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
            <div className="lg:col-span-6 flex flex-col justify-between rounded-xl bg-white shadow-[0px_4px_21px_0px_#00000014]">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg lg:text-xl text-black " + poppinsfont
                  }
                >
                  Offline Functionality
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-[16px] leading-[130%] text-[#393939] pt-2 pb-8 max-w-[437px] " +
                    dmsansfont
                  }
                >
                  Perfect for businesses to use in disconnected and restricted
                  environments.
                </p>
              </div>
              <div className="max-h-[400px]">
                <Image
                  src="/images/optimized/microsoft-ltsc/grid3.png"
                  alt="Offline Functionality"
                  width={1000}
                  height={1000}
                  className="object-cover rounded-b-xl max-h-[400px]"
                />
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-white shadow-[0px_4px_21px_0px_#00000014]">
              <div className="p-6">
                <p
                  className={
                    "font-medium text-lg lg:text-xl text-black " + poppinsfont
                  }
                >
                  Enhanced Security
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-[16px] leading-[130%] text-[#393939] pt-2 pb-8 " +
                    dmsansfont
                  }
                >
                  Ensures protection against cyber threats and vulnerabilities
                  with enterprise-grade security.
                </p>
              </div>
              <div className="max-h-[400px] flex items-end justify-end rounded-xl">
                <Image
                  src="/images/optimized/microsoft-ltsc/grid4.png"
                  alt="Enhanced Security"
                  width={1000}
                  height={2500}
                  className="object-cover rounded-b-xl max-h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
