import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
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
            width={700}
            height={700}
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
              className={"font-[600] text-[#1818B3] text-[20px] " + poppinsfont}
            >
              {props.subtitle}
            </div>
          )}
          <h3
            class={
              "title text-4xl md:text-5xl font-bold lg:text-left text-center !leading-[56px] " +
              poppinsfont
            }
          >
            {props.title}
          </h3>
          <div
            class={
              "des text-[17px] font-[400] lg:text-left text-center !leading-[32px] max-w-[650px] text-[#424B57] " +
              poppinsfont
            }
          >
            {props.des}
          </div>
          {props.points && (
            <div className="mt-1">
              {props.points.map((point) => (
                <div className="mt-3">
                  <ul>
                    <li
                      className={`list-disc list-inside ${poppinsfont} font-[500]`}
                    >
                      {point.title}
                    </li>
                  </ul>
                  <ul>
                    <li className={`list-none pl-5 mt-1 text-[#707070] ${poppinsfont} max-w-[650px]`}>{point.description}</li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          <Link href={props.link}>
            <button
              class={
                "cta text-black border-black border-2 px-8 py-2 hover:scale-105 text-[16px] transition duration-500 flex mt-6 font-[500] items-center justify-center " +
                montserratfont
              }
            >
              <span>{props.buttonName}</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
