import Image from "next/image";
import { WHY_CHOOSE_DATA } from "../constant";

const WhyChoose = () => {
  const WHY_CHOOSE_DATA = {
    heading: {
      mainPrefix: "Why Choose ",
      highlightedText: " Nest Nepal ",
      mainSuffix: "as Your Google Partner?",
    },
    items: [
      {
        imgSrc: "/images/optimized/microsoft-partner/point1.png",
        alt: "Certified Google Expertise",
        title: "Certified Google Expertise",
        description:
          "Our team helps businesses utilize Google productivity tools to enhance efficiency, improve communication, and enable secure, scalable digital collaboration.",
      },
      {
        imgSrc: "/revamp/google/googlelogo.webp",
        alt: "Complete Migration Support",
        title: "Complete Migration Support",
        description:
          "Full setup assistance covers account configuration, data migration, user onboarding, and easy integration across Google tools to ensure smooth adoption across teams.",
      },
      {
        imgSrc: "/images/optimized/microsoft-partner/point3.png",
        alt: "Reliable Local Support in Nepal",
        title: "Reliable Local Support in Nepal",
        description:
          "Responsive local support is available for troubleshooting and optimization, ensuring smooth operations aligned with the corporate needs of Nepali businesses.",
      },
    ],
  };
  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <h2
            className={
              "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:!leading-[130%] text-[#12141D] "
            }
          >
            {WHY_CHOOSE_DATA.heading.mainPrefix}
            <span className="text-[#1A326D]">
              {WHY_CHOOSE_DATA.heading.highlightedText}
            </span>
            {WHY_CHOOSE_DATA.heading.mainSuffix}
          </h2>

          {WHY_CHOOSE_DATA.items.map((item, index) => (
            <div
              key={index}
              className={`flex gap-4 ${index === 0 ? "mt-10" : "mt-6"}`}
            >
              <div>
                <Image
                  src={item.imgSrc}
                  alt={item.alt}
                  width={37}
                  height={37}
                />
              </div>
              <div className="flex flex-col">
                <h3
                  className={
                    "font-semibold text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] "
                  }
                >
                  {item.title}
                </h3>
                <p
                  className={
                    "text-sm sm:text-base lg:text-base sm:leading-6 text-[#404040] pt-2"
                  }
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden xl:flex justify-center items-center">
          <Image
            src={"/revamp/google/skeleton.png"}
            alt="Nest Logo"
            width={610}
            height={610}
          />
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
