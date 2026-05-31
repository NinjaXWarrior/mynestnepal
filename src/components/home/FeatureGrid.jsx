import Image from "next/image";
import { poppinsfont } from "../font/poppins";
import homeData from "@/data/home.json";

const WhyWork = () => {
  const { title, subtitle, cards } = homeData.why_work;
  const { local_partner, websites_hosted, girl, trusted_partner, logo, cloud_solutions, security } = cards;

  return (
    <div className="container py-12">
      <div className={"font-bold text-[21px] md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12"}>
        <h2>{title}</h2>
        <h3 className={"font-[400] text-sm sm:text-base lg:text-xl text-center leading-[22px] text-[#242424] pt-3 sm:pt-5 max-w-4xl mx-auto"}>
          {subtitle}
        </h3>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-8 rounded-2xl">

        {/* Local Partner */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 p-6 bg-[#FCFDFD] rounded-2xl shadow-[0px_4px_21px_2px_#00000014] overflow-hidden">
          <div className="flex items-center md:justify-center h-full w-full">
            <p className={"font-semibold text-lg md:text-xl leading-[130%] max-w-[300px] " + poppinsfont}>
              {local_partner.title}
            </p>
          </div>
          <div className="flex items-center justify-center h-full p-4 lg:p-0">
            <Image src={local_partner.image.src} width={local_partner.image.width} height={local_partner.image.height} alt={local_partner.image.alt} className="w-full" />
          </div>
        </div>

        {/* Right column: websites hosted + girl */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2 grid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-12 gap-4 md:gap-6 lg:gap-8">
            <div className="lg:row-span-3 rounded-2xl whywork-gradient border-[1px] border-[#F0F0F0] shadow-[0px_4px_21px_2px_#00000014] items-center justify-center">
              <div className="flex items-center justify-between h-full">
                <div className="p-6 flex flex-col items-center justify-center">
                  <p className="font-bold text-lg sm:text-3xl md:text-4xl text-white">{websites_hosted.stat}</p>
                  <p className="text-white font-[500] text-base md:text-lg">{websites_hosted.label}</p>
                </div>
                <div className="flex items-start justify-end">
                  <Image src={websites_hosted.image.src} width={websites_hosted.image.width} height={websites_hosted.image.height} alt={websites_hosted.image.alt} className="w-full max-w-[100px] md:max-w-[170px]" />
                </div>
              </div>
            </div>
            <div className="lg:row-span-9 whywork-gradient rounded-2xl shadow-[0px_4px_21px_2px_#00000014] flex items-center justify-center">
              <div className="flex items-end h-full">
                <Image src={girl.image.src} width={girl.image.width} height={girl.image.height} alt={girl.image.alt} className="w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Partner */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-2 whywork-gradient shadow-[0px_4px_21px_2px_#00000014] rounded-2xl flex">
          <div className={"flex items-end h-full w-full justify-center text-white p-6 lg:min-h-[350px] font-semibold text-lg md:text-xl leading-[130%]"}>
            <p className="md:p-6 lg:max-w-[210px]">{trusted_partner.title}</p>
          </div>
          <div className="flex items-end justify-end w-full overflow-hidden">
            <Image src={trusted_partner.image.src} width={trusted_partner.image.width} height={trusted_partner.image.height} alt={trusted_partner.image.alt} className="rounded-2xl max-w-[120px] md:max-w-[230px] overflow-hidden" />
          </div>
        </div>

        {/* Logo */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-2 min-h-[250px] lg:min-h-[350px] whywork-gradient shadow-[0px_4px_21px_2px_#00000014] rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-center h-full w-full">
            <Image src={logo.image.src} width={logo.image.width} height={logo.image.height} alt={logo.image.alt} className="max-w-[150px] md:max-w-[250px]" />
          </div>
        </div>

        {/* Cloud Solutions */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 relative min-h-[200px] lg:min-h-[390px] rounded-2xl h-full w-full shadow-[0px_4px_21px_2px_#00000014] bg-[#0b2d55] overflow-hidden">
          <Image src={cloud_solutions.bgImage.src} alt={cloud_solutions.bgImage.alt} fill loading="lazy" className="hidden h-full w-full lg:flex object-cover!" />
          <p className={"font-semibold text-lg md:text-xl leading-[130%] text-white flex items-center h-full max-w-[350px] md:mx-auto w-full p-6 relative z-[1]"}>
            {cloud_solutions.title}
          </p>
        </div>

        {/* Security */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-4 relative bg-[#FCFDFD] shadow-[0px_4px_21px_2px_#00000014] rounded-2xl flex flex-col md:flex-row sm:p-4 md:p-6">
          <div>
            <p className={"font-semibold text-lg md:text-xl leading-[130%] text-[#060606] p-6 max-w-md flex items-center"}>
              {security.title}
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image src={security.image.src} width={security.image.width} height={security.image.height} alt={security.image.alt} className="w-full max-w-[300px] md:max-w-none" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default WhyWork;