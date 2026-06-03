import Image from "next/image";
import { FUNCTIONALITY_CONTENT } from "../constant";

const Functionality = () => {
  const { header, cards: data } = FUNCTIONALITY_CONTENT;

  return (
    <section>
     {/* circular gradient in the background */}
      <div className="absolute left-box translate-y-[80%] -z-10"></div>
      <div className="absolute left-box right-0 translate-y-[80%] -z-10"></div>
      
      {/* main content */}
      <div className="container py-12 z-20" id="plans">
        <div
          className={
            "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 "
          }
        >
          <h2>{header.title}</h2>
          <h3
            className={
              "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 "
            }
          >
            {header.subtitle}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="grid lg:grid-rows-10 gap-8">
            <div className="lg:row-span-6 p-6 flex flex-col justify-between rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
              <div className="">
                <p
                  className={"font-semibold text-lg sm:text-xl leading-[130%] "}
                >
                  {data.community.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 "
                  }
                >
                  {data.community.description}
                </p>
              </div>
              <div className="hidden lg:flex">
                <Image
                  src={data.community.imgSrc}
                  height={data.community.imgHeight}
                  width={data.community.imgWidth}
                  alt={data.community.title}
                />
              </div>
            </div>
            <div className="lg:row-span-4 p-6 grid grid-cols-1 lg:grid-cols-2 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
              <div className="">
                <p
                  className={
                    "font-semibold text-lg sm:text-xl leading-[130%] lg:text-nowrap "
                  }
                >
                  {data.security.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 "
                  }
                >
                  {data.security.description}
                </p>
              </div>
              <div className="lg:flex justify-center items-end hidden">
                <Image
                  src={data.security.imgSrc}
                  height={data.security.imgHeight}
                  width={data.security.imgWidth}
                  alt={data.security.title}
                />
              </div>
            </div>
          </div>
          <div className="grid lg:grid-rows-10 gap-8">
            <div className="lg:row-span-6 grid lg:grid-rows-10 gap-8">
              <div className="row-span-6 grid grid-cols-1 lg:grid-cols-2 p-6 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
                <div className="">
                  <p
                    className={
                      "font-semibold text-lg sm:text-xl leading-[130%] "
                    }
                  >
                    {data.expertise.title}
                  </p>
                  <p
                    className={
                      "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[313px] pt-2 "
                    }
                  >
                    {data.expertise.description}
                  </p>
                </div>
                <div className="hidden lg:flex justify-center items-end">
                  <Image
                    src={data.expertise.imgSrc}
                    height={data.expertise.imgHeight}
                    width={data.expertise.imgWidth}
                    alt={data.expertise.title}
                  />{" "}
                </div>
              </div>
              <div className="flex lg:justify-start lg:items-center lg:row-span-4 p-6 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
                <div className="">
                  <p
                    className={
                      "font-semibold text-lg sm:text-xl leading-[130%] "
                    }
                  >
                    {data.innovation.title}
                  </p>
                  <p
                    className={
                      "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 "
                    }
                  >
                    {data.innovation.description}
                  </p>
                </div>
                <div className="hidden lg:flex ">
                  <Image
                    src={data.innovation.imgSrc}
                    height={data.innovation.imgHeight}
                    width={data.innovation.imgWidth}
                    alt={data.innovation.title}
                  />{" "}
                </div>
              </div>
            </div>
            <div className="lg:row-span-4 p-6  rounded-2xl shadow-[0px_4px_21px_2px_#00000014] relative">
              <div className="">
                <p
                  className={"font-semibold text-lg sm:text-xl leading-[130%] "}
                >
                  {data.capabilities.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[321px] pt-2 "
                  }
                >
                  {data.capabilities.description}
                </p>
              </div>
              <div className=" hidden xl:flex absolute bottom-5 right-2">
                <Image
                  src={data.capabilities.imgSrc}
                  height={data.capabilities.imgHeight}
                  width={data.capabilities.imgWidth}
                  alt={data.capabilities.title}
                />{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Functionality;
