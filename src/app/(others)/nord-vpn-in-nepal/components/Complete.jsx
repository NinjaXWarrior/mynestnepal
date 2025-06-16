import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const features = [
  {
    title: "Total Security Across All Devices",
    description:
      "Protect up to 10 devices with a single NordVPN account including PCs, Macs, Androids, iPhones, routers, and even Smart TVs.",
    image: "/images/optimized/nord-vpn/grid1.png",
    bgColor: "bg-[#EFEFEF]",
    textColor: "text-[#2C2C2C]",
    textDescColor: "text-[#070707]",
  },
  {
    title: "Access a Safer, Smarter Internet",
    description:
      "Get fast, secure, and private internet access with NordVPN, trusted by millions worldwide and now available in Nepal.",
    image: "/images/optimized/nord-vpn/grid2.png",
    bgColor: "bg-gradient-to-b from-[#0C0A0D] to-[#0C0A0D]",
    textColor: "text-white",
    textDescColor: "text-white",
  },
  {
    title: "One of the Fastest VPNs in the World",
    description:
      "With NordLynx technology and unlimited bandwidth, NordVPN delivers unmatched speed for all your online needs.",
    image: "/images/optimized/nord-vpn/grid4.png",
    bgColor: "bg-[#4580FF]",
    textColor: "text-white",
    textDescColor: "text-white",
  },
  {
    title: "Threat Protection Pro",
    description:
      "Block ads, trackers, and phishing attempts, and stay safe without needing extra antivirus tools.",
    image: "/images/optimized/nord-vpn/grid5.png",
    bgColor: "bg-[#EFEFEF]",
    textColor: "text-[#2C2C2C]",
    textDescColor: "text-[#070707]",
  },
];

const Complete = () => {
  return (
    <div className="container py-12 ">
      <div className="pb-10 text-center">
        <h2
          className={
            "font-bold text-[22px] md:text-3xl lg:text-[40px] sm:leading-[130%] text-[#303030] " +
            montserratfont
          }
        >
          Nord VPN in Nepal: Robust Protection, Powerful Features
        </h2>
        <p
          className={
            "text-sm md:text-base lg:text-lg font-medium text-[#202020] sm:leading-[140%] py-2 pt-5 " +
            dmsansfont
          }
        >
          Learn Why NordVPN is one of the most popular VPN in the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.slice(0, 2).map((feature, i) => (
          <div
            key={i}
            className={`${feature.bgColor} rounded-2xl flex flex-col justify-between `}
          >
            <div className="p-6">
              <p
                className={`font-semibold text-lg md::text-xl lg:text-[30px] sm:leading-[100%] ${feature.textColor} ${poppinsfont}`}
              >
                {feature.title}
              </p>
              <p
                className={`font-normal text-sm sm:text-base sm:leading-6 pt-2 ${feature.textDescColor} ${dmsansfont}`}
              >
                {feature.description}
              </p>
            </div>
            <div>
              <Image
                src={feature.image}
                width={800}
                height={612}
                alt={feature.title}
                className="rounded-b-2xl"
              />
            </div>
          </div>
        ))}

        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2">
          <div className="hidden md:block relative">
            <Image
              src="/images/optimized/nord-vpn/grid3.png"
              alt="Global Server Network, Local Advantage"
              height={1000}
              width={1000}
              className="rounded-l-2xl object-cover"
            />
          </div>
          <div className="block md:hidden">
            <Image
              src="/images/optimized/nord-vpn/grid3.png"
              width={612}
              height={612}
              alt="Global Server Network, Local Advantage"
              className="w-full h-full rounded-t-2xl"
            />
          </div>
          <div className="p-6 bg-[#EFEFEF] rounded-b-2xl md:rounded-bl-none md:rounded-r-2xl flex flex-col justify-center items-center">
            <div className="max-w-lg mx-auto">
              <p
                className={
                  "font-semibold text-lg md::text-xl lg:text-[30px] sm:leading-[100%] text-[#2C2C2C] " +
                  poppinsfont
                }
              >
                Global Server Network, Local Advantage
              </p>
              <p
                className={
                  "font-normal text-sm sm:text-base sm:leading-6 text-[#070707] pt-2 " +
                  dmsansfont
                }
              >
                Connect to over 7,800 VPN servers across 60+ countries,
                including high-speed options ideal for streaming, gaming, or
                remote work.
              </p>
            </div>
          </div>
        </div>

        {features.slice(2).map((feature, i) => (
          <div
            key={i}
            className={`${feature.bgColor} rounded-2xl flex flex-col justify-between `}
          >
            <div className="p-6">
              <p
                className={`font-semibold text-lg md::text-xl lg:text-[30px] sm:leading-[100%] ${feature.textColor} ${poppinsfont}`}
              >
                {feature.title}
              </p>
              <p
                className={`font-normal text-sm sm:text-base sm:leading-6 pt-2 ${feature.textDescColor} ${dmsansfont}`}
              >
                {feature.description}
              </p>
            </div>
            <div>
              <Image
                src={feature.image}
                width={600}
                height={612}
                alt={feature.title}
                className="rounded-b-2xl w-full h-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Complete;
