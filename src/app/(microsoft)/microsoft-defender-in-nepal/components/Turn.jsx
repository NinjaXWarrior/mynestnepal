import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Check, X } from "lucide-react";
import Image from "next/image";

const Turn = () => {
  const featureList = [
    {
      title: "Threat Protection Pro™: Anti-malware and advanced browsing",
      others: false,
      defender: true,
    },
    {
      title: "Real-time phishing detection and website scanning",
      others: false,
      defender: true,
    },
    {
      title: "Cloud-based threat intelligence",
      others: false,
      defender: true,
    },
    {
      title: "Secure VPN with unlimited bandwidth",
      others: false,
      defender: true,
    },
    {
      title: "Automatic software patching and update alerts",
      others: false,
      defender: true,
    },
  ];

  const renderFeatureList = (key) =>
    featureList.map((item, idx) => (
      <div key={idx} className="flex items-start gap-2">
        {item[key] ? (
          <Check color="#4392FC" strokeWidth={3} size={20} />
        ) : (
          <X color="#E32728" strokeWidth={3} size={20} />
        )}
        <p
          className={
            "text-sm sm:text-base font-medium text-[#2C2C2C] leading-[130%] " +
            dmsansfont
          }
        >
          {item.title}
        </p>
      </div>
    ));

  return (
    <section className="container my-12">
      <div className="text-center mb-10">
        <p
          className={
            "text-sm sm:text-base font-semibold text-[#4580FF] " + poppinsfont
          }
        >
          Microsoft Defender For Your Business
        </p>
        <h2
          className={
            "text-[22px] sm:text-3xl md:text-[40px] font-bold text-[#303030] !leading-[120%] mt-5 max-w-[850px] mx-auto " +
            montserratfont
          }
        >
          Microsoft Defender: Smarter{" "}
          <span className="bg-gradient-to-r from-[#303030] to-[#4580FF] text-transparent bg-clip-text">
            Alternative
          </span>{" "}
          to Other Antiviruses
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto max-w-7xl">
        <div className="space-y-6">
          <div className="bg-[#F2F2F2] rounded-2xl flex justify-center items-end h-52 md:h-72 py-4 md:py-0">
            <Image
              src="/images/optimized/defender/newdefender2.png"
              width={177}
              height={177}
              alt="MS Defender"
              className="object-contain"
            />
          </div>

          <div className="hidden md:flex items-center justify-center gap-4">
            <div className="h-[1.5px] w-1/3 bg-gradient-to-r from-[#EBEBEB] to-[#B5B5B5] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#B5B5B5] rounded-full" />
            </div>
            <div
              className={
                "w-1/3 py-1 border-[1.5px] border-[#EBEBEB] rounded-full text-center text-[#B5B5B5] text-[22px] font-medium " +
                poppinsfont
              }
            >
              Other
            </div>
            <div className="h-[1.5px] w-1/3 bg-gradient-to-l from-[#EBEBEB] to-[#B5B5B5] relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#B5B5B5] rounded-full" />
            </div>
          </div>
          <div className="space-y-4">{renderFeatureList("others")}</div>
        </div>
        <div className="space-y-6">
          <div className="bg-[#F2F2F2] rounded-2xl flex justify-center items-end h-52 md:h-72 py-4 md:py-0">
            <Image
              src="/images/optimized/defender/defender.png"
              width={177}
              height={177}
              alt="MS Defender"
              className="object-contain"
            />
          </div>

          <div className="hidden md:flex items-center justify-center gap-4">
            <div className="h-[1.5px] w-1/3 bg-gradient-to-r from-[#E6E6FF] to-[#2971F1] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#2971F1] rounded-full" />
            </div>
            <div
              className={
                "w-1/3 py-1 border-[1.5px] border-[#2971F1] rounded-full text-center text-[#2971F1] text-[22px] font-medium " +
                poppinsfont
              }
            >
              MS Defender
            </div>
            <div className="h-[1.5px] w-1/3 bg-gradient-to-l from-[#E6E6FF] to-[#2971F1] relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#2971F1] rounded-full" />
            </div>
          </div>
          <div className="space-y-4">{renderFeatureList("defender")}</div>
        </div>
      </div>
    </section>
  );
};

export default Turn;
