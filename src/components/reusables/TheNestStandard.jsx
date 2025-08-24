import Image from "next/image";
import { dmsansfont } from "../font/dmsans";
import { montserratfont } from "../font/montserrat";
import { poppinsfont } from "../font/poppins";
import Button from "./Button";

const features = [
  {
    icon: "/images/optimized/home/standard1.png",
    text: "Your data stays safe with automatic protection and daily backups.",
  },
  {
    icon: "/images/optimized/home/standard2.png",
    text: "Delivering instant page loads, boosting SEO, & user experience.",
  },
  {
    icon: "/images/optimized/home/standard3.png",
    text: "From student projects to successful businesses, Nest handles it all.",
  },
  {
    icon: "/images/optimized/home/standard4.png",
    text: "No bots, no waiting. Just real experts solving your problems fast.",
  },
];

function TheNestStandard() {
  return (
    <div className="container">
      <div className="bg-[linear-gradient(107.36deg,_#4697FE_2.81%,_#2778F2_58%)] pt-5 xl:pt-16 rounded-2xl">
        <div className="grid grid-cols-1 xl:grid-cols-2 ">
          <div className="flex flex-col justify-center w-full p-6 lg:p-8 relative">
            <div className="absolute -top-2 -right-5 hidden 2xl:block">
              <Image
                src="/images/optimized/home/standard-arrow.png"
                width={216}
                height={41}
                alt="neststandard"
              />
            </div>
            <div>
              <p className={"pb-2.5 lg:pb-5 font-[600] leading-4 text-sm md:text-xl" + poppinsfont}>
                <span className="text-white py-2 rounded-md">
                  Ready to dive in?
                </span>
              </p>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[50px] lg:max-w-[499px] text-white " +
                  poppinsfont
                }
              >
                The Nest Standard
              </h1>
              <p
                className={
                  "text-white leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                The Nest Standard is our commitment to every customer: fast
                websites, strong security, effortless scalability, and human
                support you can count on. When you choose Nest Nepal, you get
                peace of mind.
              </p>

              <div className="flex flex-col gap-4 mt-6">
                {features.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-[#74B0FF] p-2 rounded-xl flex items-center justify-center">
                      <Image
                        src={item.icon}
                        width={24}
                        height={24}
                        alt="neststandard"
                      />
                    </div>
                    <p
                      className={
                        "text-white text-sm sm:text-base " + dmsansfont
                      }
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex">
                <Button
                  className="hover:scale-[1.03] transition-all ease-in-out duration-300 text-[#3C8DFA]"
                  variant="whitebg"
                  href="#plans"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
          <div className="hidden xl:flex items-end justify-end">
            <Image
              src="/images/optimized/home/neststandard.png"
              width={700}
              height={532}
              alt="neststandard"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TheNestStandard;
