import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const features = [
  {
    title: "Azure Virtual Machines",
    description:
      "Analyze patient data and hospital operations to enhance care quality and resource allocation.",
    image: "/images/optimized/microsoft-azure/grid1.png",
    height: 217,
    width: 647,
    alt: "Innovation Hub",
  },
  {
    title: "Azure SQL Databases",
    description:
      "Analyze patient data and hospital operations to enhance care quality and resource allocation.",
    image: "/images/optimized/microsoft-azure/grid2.png",
    height: 320,
    width: 647,
    alt: "Data-Driven Decisions",
  },
  {
    title: "Azure Storage",
    description:
      "Analyze patient data and hospital operations to enhance care quality and resource allocation.",
    image: "/images/optimized/microsoft-azure/grid3.png",
    height: 230,
    width: 422,
    alt: "Robust Security",
  },
  {
    title: "Azure App Services",
    description:
      "Analyze patient data and hospital operations to enhance care quality and resource allocation.",
    image: "/images/optimized/microsoft-azure/grid4.png",
    height: 302,
    width: 422,
    alt: "Global Reach & Scalability",
  },
  {
    title: "Azure Monitor",
    description:
      "Analyze patient data and hospital operations to enhance care quality and resource allocation.",
    image: "/images/optimized/microsoft-azure/grid5.png",
    height: 253,
    width: 422,
    alt: "AI & ML Integration",
  },
];

const Benefits = () => {
  return (
    <div className="container py-12" id="benefits">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>Powerful features to simplify your cloud experience</h2>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-rows-2 lg:grid-cols-1">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {features.slice(0, 2).map((feature, index) => (
            <div
              key={index}
              className="flex flex-col bg-[#F8FAFB] rounded-2xl border-[1px] border-[#E6E6E6] p-6"
            >
              <div className="flex justify-center md:justify-end items-center rounded-2xl">
                <Image
                  src={feature.image}
                  height={feature.height}
                  width={feature.width}
                  alt={feature.alt}
                  className="w-full h-full"
                />
              </div>
              <div className="pt-6 flex flex-col justify-end gap-2">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl text-[#303030] leading-6 " +
                    poppinsfont
                  }
                >
                  {feature.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base text-[#565656] leading-6 max-w-lg " +
                    dmsansfont
                  }
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.slice(2).map((feature, index) => (
            <div
              key={index}
              className="p-6 grid bg-[#F8FAFB] rounded-2xl border-[1px] border-[#E6E6E6]"
            >
              <div className="pt-6 flex justify-center items-center rounded-t-2xl">
                <Image
                  src={feature.image}
                  height={feature.height}
                  width={feature.width}
                  alt={feature.alt}
                  className="w-full h-full"
                />
              </div>
              <div className="flex flex-col justify-end gap-2">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl text-[#303030] leading-6 " +
                    poppinsfont
                  }
                >
                  {feature.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base text-[#565656] leading-6 max-w-lg " +
                    dmsansfont
                  }
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
