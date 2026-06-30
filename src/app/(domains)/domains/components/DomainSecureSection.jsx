import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const DomainSecureSection = ({
  title,
  content1,
  content2 = "",
  link,
  list,
  image,
  reverse,
  btn_link,
  checkBg,
  btnShow = false,
  btnText = "Buy a domain",
  btnClass = "bg-[#3174F0] text-white ",
  iconClass,
}) => {
  return (
    <div
      className={`flex justify-between items-center flex-col gap-8 lg:gap-10 2xl:gap-16 ${reverse && "lg:flex-row-reverse"} lg:flex-row`}
    >
      <div className="w-full lg:w-[50%] flex flex-col gap-5">
        <h3 className="font-bold text-[28px] sm:text-[32px] 2xl:text-[40px] leading-[110%] lg:leading-[120%] tracking-[0px] xl:max-w-[500px] 2xl:max-w-2xl">
          {title}
        </h3>
        {content1 && (
          <p className="font-normal text-[14px] md:text-[18px]  leading-[130%] md:leading-[140%] xl:leading-[145%] 2xl:leading-[155%] tracking-[0px] xl:max-w-xl 2xl:max-w-3xl text-justify md:text-left lg:text-justify xl:text-left">
            {content1}
          </p>
        )}
        {content2 && (
          <p className="font-normal text-[14px] md:text-[18px]  leading-[130%] md:leading-[140%] xl:leading-[145%] 2xl:leading-[155%] tracking-[0px] xl:max-w-xl 2xl:max-w-3xl text-justify md:text-left lg:text-justify xl:text-left">
            {content2}
          </p>
        )}

        <div className="space-y-3 mt-2">
          {list?.map((feature, index) => {
            return (
              <div key={index} className="flex gap-2.5 items-center">
                <div
                  className={``}
                >
                  <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8.50529L6.00704 11.5L12 5.5" stroke="#045DC3" strokeWidth="2.5" strokeLinecap="square" />
                  </svg>
                </div>

                <p className="font-normal text-[16px] leading-[120%] 2xl:leading-[115%] tracking-[0px] 2xl:text-justify">
                  {feature.title}
                </p>
              </div>
            );
          })}
        </div>
        {btnShow && (
          <Link
            href={btn_link}
            className={`text-[14px] md:text-[16px] font-medium w-fit px-5 py-2.5 rounded-lg mt-3 hover:scale-105 transition-transform duration-200 ${btnClass}`}
            style={{
              background: "linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), #A1FF62"
            }}
          >
            {btnText}
          </Link>
        )}
      </div>

      <div className="relative w-full md:w-[420px] lg:w-[440px] xl:w-[540px] 2xl:w-[620px]">
        <Image
          quality={95}
          className="object-cover md:object-contain w-full h-auto md:min-h-[440px] lg:min-h-[400px] "
          height={1200}
          width={1200}
          src={image}
          alt="secure"
        />


      </div>
    </div>
  );
};

export default DomainSecureSection;
