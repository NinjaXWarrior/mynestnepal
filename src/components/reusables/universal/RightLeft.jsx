import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function RightLeft(props) {
  return (
    <section class="mx-auto container px-4 lg:px-8 flex lg:w-full my-20">
      <div class="flex flex-col lg:flex-row justify-around gap-6 lg:items-left items-center w-full">
        <div class="right-image ">
          <Image
            width={500}
            height={500}
            src={props.image}
            class="aspect-square"
            alt={props.alt}
          />
        </div>
        <div class="mt-6 lg:mt-0 lg:ms-0 left-text lg:w-[50%] flex flex-col gap-5 justify-center items-center lg:items-start">
          {props.subtitle && (
            <div className={"font-[400] " + poppinsfont}>{props.subtitle}</div>
          )}
          <div
            class={
              "title text-4xl lg:text-[48px] leading-[50px] font-bold lg:text-left text-center " +
              sourceserifprofont
            }
          >
            {props.title}
          </div>
          <div class="des text-md lg:text-lg font-[400] lg:text-left text-center leading-[24px] max-w-[650px]">
            {props.des}
          </div>
          <Link href={props.link}>
            <button class="rounded-sm cta border-2 border-[#1D4191] bg-[#1D4191] text-white px-10 py-3 hover:scale-105 text-[16px] transition duration-500 flex w-fit">
              <span>{props.buttonName}</span>
              <div className="ms-3">
                <ArrowRight />
              </div>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
