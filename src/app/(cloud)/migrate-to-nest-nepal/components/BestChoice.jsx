import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const BestChoice = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] lg:leading-[130%] text-[#242424] max-w-3xl " +
            montserratfont
          }
        >
          What makes Nest Nepal the <span className="text-[#49A2FA]">#1</span>{" "}
          Choice for You?
        </h2>
        {/* <p
          className={
            "font-[400] text-xl leading-[100%] text-[#242424] mt-5 " +
            dmsansfont
          }
        >
          All of our Nepali VPS Hosting plans have the following features
        </p> */}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="lg:col-span-4 bg-gradient-to-r from-[#D4E6FF] to-[#F5F9FF] rounded-2xl flex flex-col lg:flex-row justify-between items-center">
          <div className="flex justify-center items-end">
            <Image
              src="/images/optimized/migration/choice1.png"
              height={300}
              width={690}
              alt="Priority Support"
              className="rounded-b-2xl"
            />
          </div>
          <div>
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#2B2B2B] leading-6 " +
                  poppinsfont
                }
              >
                Priority Support
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 lg:max-w-[219px] pt-2 " +
                  dmsansfont
                }
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 bg-gradient-to-b from-[#BFE6AC] to-[#BFE6AC] lg:bg-[url('/images/optimized/migration/choice2.png')] bg-cover rounded-2xl lg:p-6 flex lg:flex-col flex-col-reverse">
          <div>
            <div className="flex flex-col p-6 lg:p-0 lg:pb-6 lg:items-center h-full">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#3AA323] lg:text-center leading-6 " +
                  poppinsfont
                }
              >
                Competitive Pricing
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#3AA323] leading-6 lg:text-center pt-2 max-w-xs " +
                  dmsansfont
                }
              >
                While offering premium hosting services, I would strive to
                maintain competitive pricing to provide value for money.
              </p>
            </div>
          </div>
          {/* <div className="flex justify-center items-center ">
            <Image
              src="/images/optimized/migration/choice2.png"
              height={246}
              width={246}
              alt="image2"
            />
          </div> */}
        </div>
        <div className="lg:col-span-3 bg-[#FFF0C0] rounded-2xl flex justify-between flex-col-reverse lg:flex-row">
          {" "}
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#2B2B2B] leading-6 " +
                poppinsfont
              }
            >
              Free SSL Certificate
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 max-w-md pt-2 " +
                dmsansfont
              }
            >
              Options to set up professional email addresses associated with
              your domain.
            </p>
          </div>
          <div className="flex justify-center items-end">
            <Image
              src="/images/optimized/migration/choice3.png"
              height={485}
              width={856}
              alt="Free SSL Certificate"
              className="rounded-b-2xl"
            />
          </div>
        </div>
        <div className="lg:col-span-3 bg-[#F4F9FF] rounded-2xl flex justify-between flex-col lg:flex-row lg:min-h-[382px] p-6 md:p-8 ">
          {" "}
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/migration/choice4.png"
              height={131}
              width={400}
              alt="Daily Backup"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#2B2B2B] lg:text-right leading-6 " +
                poppinsfont
              }
            >
              Daily Backup
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#2B2B2B] leading-6 lg:text-right lg:max-w-[258px] pt-2 " +
                dmsansfont
              }
            >
              Offers a range of plans to accommodate varying resource needs,
              allowing for easy upgrades as your requirements grow.
            </p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-[linear-gradient(228.14deg,_#D5E6FF_0%,_#F5F9FF_98.73%)] rounded-2xl">
          {" "}
          <div className="flex flex-col justify-between h-full">
            <div className="p-6 text-[#2B2B2B]">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#2B2B2B] leading-6 " +
                  poppinsfont
                }
              >
                Easy Migration
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-6 text-[#2B2B2B] lg:max-w-xs pt-2 " +
                  dmsansfont
                }
              >
                Assistance with migrating your existing website or application
                to Nest Nepal's VPS hosting
              </p>
            </div>
            <div className="flex justify-start items-end">
              <Image
                src="/images/optimized/migration/choice5.png"
                height={300}
                width={493}
                alt="Easy Migration"
                className="rounded-b-2xl "
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-gradient-to-r from-[#A4C9FF] to-[#6D9FE5] rounded-2xl flex lg:flex-col flex-col-reverse justify-between">
          {" "}
          <div className="flex lg:flex-row flex-col-reverse">
            <div className="flex justify-start items-center w-full">
              <Image
                src="/images/optimized/migration/choice6.png"
                height={389}
                width={600}
                alt="Scalable Solutions"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:pb-6">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-white lg:text-start leading-6 " +
                  poppinsfont
                }
              >
                Scalable Solutions
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-white leading-6 lg:text-start pt-2 max-w-xs " +
                  dmsansfont
                }
              >
                Nepal-based servers to ensure low latency and faster access for
                local users.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestChoice;
