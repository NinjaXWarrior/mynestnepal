import Image from "next/image";
import { WHY_CHOOSE_DATA } from "../constant";

const WhyChoose = () => {
  return (
    <div className="container py-8 md:py-12">
      {/* CHANGED: Swapped grid layout for dynamic flex stacking to control mobile order seamlessly */}
      <div className="flex flex-col-reverse lg:flex-row-reverse gap-8 w-full">
        
        {/* Left Side Container: Holds logo asset, stacks at the bottom on viewports below xl */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <Image
            src={"/revamp/aws/aws-nest-logo.webp"}
            alt="Nest Logo"
            width={610}
            height={610}
            className="w-full h-auto max-w-[610px]"
          />
        </div>
        
        {/* Right Side Container: Copywriting content engine, displays on top across mobile layouts */}
        <div className="w-full xl:w-1/2 flex flex-col justify-center">
          <h2
            className={
              "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:!leading-[130%] text-[#12141D] "
            }
          >
            {WHY_CHOOSE_DATA.heading.mainPrefix}
            <span className="text-[#F18C46]">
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
                    "text-sm sm:text-base sm:leading-7 text-[#404040] max-w-[488px] pt-2 "
                  }
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WhyChoose;