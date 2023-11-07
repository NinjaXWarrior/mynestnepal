import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function RightLeft(props) {
  return (
    <section class="mx-auto container px-4 lg:px-8 flex lg:w-full my-10">
      <div class="flex flex-col-reverse lg:flex-row justify-between gap-6 lg:items-left items-center">
        <div class="right-image ">
          <img
            src={props.image}
            class="w-[500px] aspect-square rounded-3xl"
            alt={props.alt}
          />
        </div>
        <div class="left-text lg:w-[50%] flex flex-col gap-5 justify-center items-center lg:items-start">
          <div
            class={
              "title text-4xl lg:text-5xl font-bold lg:text-left text-center " +
              sourceserifprofont
            }
          >
            {props.title}
          </div>
          <div class="des text-sm lg:text-md font-light lg:text-left text-center font-['source_serif_pro']">
            {props.des}
          </div>
          <Link href={props.link}>
            <button class="rounded-sm cta border-2 border-black px-3 py-3 hover:scale-105 transition duration-500 flex flex-col w-fit">
              <span>{props.buttonName}</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
