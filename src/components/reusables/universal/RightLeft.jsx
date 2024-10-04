import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function RightLeft(props) {
  return (
    <section
      class="mx-auto container px-4 lg:px-8 flex lg:w-full my-24"
      style={props.style ? props.style : null}
    >
      <div class="flex flex-col lg:flex-row justify-around gap-6 lg:items-left items-center w-full">
        <div class="right-image rounded-[2px] relative">
          <Image
            width={500}
            height={500}
            src={props.image}
            class="rounded-[2px]"
            alt={props.alt}
            loading="lazy"
          />
          {props.iconsrc && (
            <div
              className="absolute -right-2 md:-right-12 -bottom-2 md:bottom-20 rounded-[16px] bg-white z-2 xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
              style={{ boxShadow: "15px 17px 49px 0px #0000001A" }}
            >
              <Image
                width={90}
                height={90}
                src={props.iconsrc}
                alt={props.alt}
              />
            </div>
          )}
        </div>
        <div class="mt-6 lg:mt-0 lg:ms-10 xl:ms-10 left-text lg:w-[50%] flex flex-col gap-5 justify-center items-center lg:items-start">
          {props.subtitle && (
            <div
              className={
                "font-[700] text-[rgba(24,24,179,0.24)] text-[20px] " +
                poppinsfont
              }
            >
              {props.subtitle}
            </div>
          )}
          <h3
            class={
              "title text-4xl md:text-5xl leading-[50px] font-bold lg:text-left text-center " +
              sourceserifprofont
            }
          >
            {props.title}
          </h3>
          <div
            class={
              "des text-md lg:text-lg font-[500] lg:text-left text-center leading-[24px] max-w-[650px] text-[#424B57] " +
              poppinsfont
            }
          >
            {props.des}
          </div>
          <Link href={props.link}>
            <button
              class={
                "cta text-primaryBlue hover:scale-105 text-[18px] transition duration-500 flex mt-6 font-[400] items-center justify-center " +
                poppinsfont
              }
            >
              <span>{props.buttonName}</span>
              <div className="ms-3">
                <MoveUpRight />
              </div>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
