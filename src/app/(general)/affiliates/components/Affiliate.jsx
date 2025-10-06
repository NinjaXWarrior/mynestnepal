import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Affiliate = () => {
  const features = [
    {
      imgSrc: "/images/optimized/affiliates/aff1.png",
      imgAlt: "DOC icon",
      title: "High Conversion and Retention",
      description:
        "Our reliable hosting solutions make it easy to convert your audience while boosting both sign-ups and long-term retention.",
    },
    {
      imgSrc: "/images/optimized/affiliates/aff2.png",
      imgAlt: "Diamond icon",
      title: "Monthly Lifetime Earnings",
      description:
        "Earn monthly commissions for the lifetime of your referral. With low mix rates, this means long-term passive income from every customer you bring in.",
    },
    {
      imgSrc: "/images/optimized/affiliates/aff3.png",
      imgAlt: "Conversion window icon",
      title: "Extended Conversion Window",
      description:
        "Enjoy a 90-day tracking cookie with last-click attribution, giving you maximum credit for every referral, even if they convert weeks later.",
    },
    {
      imgSrc: "/images/optimized/affiliates/aff4.png",
      imgAlt: "Percentage icon",
      title: "30% Recurring Commission",
      description:
        "Earn up to 30% recurring commission for up to a year on every customer you refer. The more they stay, the more you earn.",
    },
    {
      imgSrc: "/images/optimized/affiliates/newaff5.png",
      imgAlt: "Support icon",
      title: "Full Support & Clarity",
      description:
        "Access your affiliate dashboard, detailed tracking tools, and dedicated support, transparency, and guidance at every step.",
    },
    {
      imgSrc: "/images/optimized/affiliates/aff6.png",
      imgAlt: "Growth icon",
      title: "Real Growth Opportunities",
      description:
        "Climb the affiliate ranks and unlock new perks as you grow. The more you refer, the more rewards you unlock.",
    },
  ];

  return (
    <div className="container my-12" id="program">
      <div className="text-center pb-12">
        <h2 className={"text-[22px] sm:text-3xl md:text-4xl font-bold text-[#242424] max-w-[460px] mx-auto "+ montserratfont}>
          An Affiliate Program Tailored to your Success
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white border border-[#E9E9E9] rounded-2xl px-6 md:px-8 py-5 shadow-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
          >
            <div className="relative mb-6">
              <div className="rounded-2xl flex items-start justify-start z-10 relative">
                <Image
                  src={feature.imgSrc}
                  width={66}
                  height={73}
                  alt={feature.imgAlt}
                />
              </div>
            </div>
            <h3 className={"font-medium text-lg text-black pb-2 "+ poppinsfont}>
              {feature.title}
            </h3>
            <p className={"text-sm text-[#393939] font-[300] leading-6 max-w-sm "+ dmsansfont}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Affiliate;
