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
        width: 37,
        height: 37,
        className: "size-7 md:size-[37px]",
      },
      {
        imgSrc: "/revamp/google/cloud.svg",
        alt: "Complete Migration Support",
        title: "Complete Migration Support",
        description:
          "The team manages the entire transition, from setup and data migration to user onboarding, ensuring zero data loss and minimal operational disruption.",
        width: 45,
        height: 30,
        className: "size-6 md:size-[30px] mx-1",
      },
      {
        imgSrc: "/revamp/icons/localSupport.svg",
        alt: "Reliable Local Support in Nepal",
        title: "Reliable Local Support in Nepal",
        description:
          "Responsive local support is available for troubleshooting and optimization, ensuring smooth operations aligned with the corporate needs of Nepali businesses.",
        width: 40,
        height: 40,
        className: "size-7 md:size-[37px]",
      },
    ],
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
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
              <div className="shrink-0">
                <Image
                  src={item.imgSrc}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className={item.className}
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
        <div className="flex lg:justify-center border border-gray-200 rounded-xl overflow-hidden items-center">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/vHrQ-Yd7XwI?si=IBGNlFCuI-3QAaXf"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="bg-white object-"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
