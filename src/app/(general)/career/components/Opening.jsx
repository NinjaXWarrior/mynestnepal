import React from "react";
import Image from "next/image";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";

const Opening = () => {
  return (
    <div className="container my-12">
      <div className=" bg-gradient-to-r from-[#0073FF] to-[#0058C2] h-auto md:h-[350px] lg:h-[400px] flex flex-col justify-center items-center relative py-10 px-6 md:py-16 rounded-2xl overflow-hidden z-[0]">
        <div className="absolute -bottom-48 -right-32 h-[400px] w-[400px] lg:min-h-[400px] lg:min-w-[400px] z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(65,_150,_255,_0.8)_0%,_rgba(0,_115,_200,_0.1)_70%,_rgba(0,_115,_200,_0.1)_100%)] rounded-full" />
        <div className="absolute -bottom-64 -right-52 h-[500px] w-[500px] lg:min-h-[500px] lg:min-w-[500px] z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(65,_150,_255,_0.8)_0%,_rgba(0,_115,_200,_0.1)_70%,_rgba(0,_115,_200,_0.1)_100%)] rounded-full" />
        <div className="absolute -top-48 -left-32 h-[500px] w-[500px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(65,_150,_255,_0.8)_0%,_rgba(0,_115,_200,_0.1)_70%,_rgba(0,_115,_200,_0.1)_100%)] rounded-full" />
        <div className="absolute -top-64 -left-52 h-[700px] w-[700px] lg:min-h-[700px] lg:min-w-[700px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(65,_150,_255,_0.8)_0%,_rgba(0,_115,_200,_0.1)_70%,_rgba(0,_115,_200,_0.1)_100%)] rounded-full" />

        <div>
          <h1
            className={
              "font-extrabold text-[22px] sm:text-2xl md:text-4xl lg:text-[60px] text-[#ffffff] !leading-[130%] text-center " +
              montserratfont
            }
          >
            Stay Updated on openings
          </h1>
          <p
            className={
              "text-sm md:text-base text-[#ffffff] py-4 !leading-[27px] max-w-3xl text-center " +
              poppinsfont
            }
          >
            {" "}
            Don't worry if you don't see the perfect role for you right now. Be
            sure to follow Nest Nepal on LinkedIn and you'll see all our roles
            as they go live!{" "}
          </p>
          <div className="flex justify-center">
            <Button
              href="https://www.linkedin.com/company/nestnepalofficial"
              variant="whitebg"
              className="!text-[#0161D7]"
            >
              Follow us on LinkdeIn
            </Button>
          </div>
          <div className="absolute bottom-10 right-0 z-[10] hidden xl:block">
            <Image
              src="/images/optimized/career/vector.png"
              alt="Vector"
              height={284}
              width={351}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Opening;
