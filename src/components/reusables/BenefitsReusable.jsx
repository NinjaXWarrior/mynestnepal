import Image from "next/image";
import { dmsansfont } from "../font/dmsans";
import { poppinsfont } from "../font/poppins";

const BenefitsReusable = ({
  title,
  subtitle,
  features,
  primaryColor = "#4969FF",
  secondaryColor = "#2447e740",
}) => {
  return (
    <div className="container my-12">
      <div
        className={"flex flex-col items-center justify-center " + dmsansfont}
      >
        <div className="text-center font-montserrat font-[700] text-[22px] sm:text-4xl md:leading-[50.4px] text-[#242424]">
          <div>
            All{" "}
            <span
              style={{
                color: primaryColor,
              }}
            >
              {title}
            </span>{" "}
            plan consists of
          </div>
        </div>
        <div
          className={
            "font-[400] text-sm sm:text-base leading-5 text-center pt-3 text-[#393939] " +
            poppinsfont
          }
        >
          {subtitle}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {features.map((features, index) => (
          <div
            key={index}
            style={{ boxShadow: "0px 0px 40px 3px #F2F2F2" }}
            className="flex flex-col items-start justify-center bg-gradient-to-r from-[#FFFFFFE5] to-[#FFFFFF00] border-[1.1px] border-[#E9E9E9] transition-all duration-300 hover:translate-y-[-5px] ease-in-out px-10 py-5 rounded-2xl"
          >
            <div className="relative">
              <div
                style={{
                  backgroundColor: primaryColor,
                }}
                className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl relative z-[2] flex items-center justify-center"
              >
                <div className="z-[2] block ">
                  <Image
                    height={35}
                    width={35}
                    className="object-contain"
                    src={features.image}
                    alt="s"
                  />
                </div>
              </div>
              <div
                style={{
                  backgroundColor: secondaryColor,
                }}
                className="min-h-16 min-w-16 max-h-16 max-w-16 rounded-2xl absolute z-[1] -bottom-3 -right-3"
              ></div>
            </div>
            <div
              className={
                " font-medium text-lg sm:text-xl leading-7 text-[#000000] tracking-tighter pt-8 pb-1 capitalize " +
                poppinsfont
              }
            >
              {features.title}
            </div>
            <div
              className={
                "font-[400] text-[15px] leading-6 tracking-wide text-[#393939] pt-2 pb-4 max-w-[350px]  " +
                dmsansfont
              }
            >
              {features.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitsReusable;
