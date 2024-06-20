import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

function Card(props) {
  return (
    <div class="border-[1px] border-[#424B57] w-fit px-5 py-5 rounded-xl hover:scale-[103%] hover:shadow-lg transition-all ease-in-out duration-1000 text-[#242424] flex flex-col justify-between">
      <div class="flex justify-between items-center">
        <h3 class="text-2xl font-bold">{props.title}</h3>
        {/* <div class="link-icon">
          <img class="h-12" src="/images/hosting/HostingIcon.svg" alt="" />
        </div> */}
      </div>
      <div class="w-[80%] leading-none my-3">
        <span class="text-xs">{props.des}</span>
      </div>
      {/* <div class="text-sm">
        <span class="font-semibold">
          Plan Started at Rs. {props.startPrice}
        </span>
      </div> */}
      <p className="text-5xl font-bold gap-3 text-[#393939]">
        <span className="text-lg">रू.</span>
        {props.startPrice}
        <s className="ps-1 text-2xl"></s>
        <span className={"text-lg font-[300] " + poppinsfont}>
          /{props.duration}
        </span>
      </p>
      <s className={"text-[12px] text-[#707070] font-[500] " + poppinsfont}>
        {props.previousPrice}
      </s>

      <Link
        href={props.link}
        class="flex border-[1px] border-[#424B57] rounded-[6px] justify-between hover:border-[#838181] transition-all ease-in-out duration-300 mt-5 px-5 py-3 items-center w-full"
      >
        <span> Get Shared</span>
        <div class="go-icon">
          <img src="/images/hosting/RightChevron.svg" alt="Get Hosting" />
        </div>
      </Link>
      <div
        className={
          "text-[#707070] font-[400] text-[12px] text-center mt-2 " +
          poppinsfont
        }
      >
        {props.renewsAt}
      </div>
    </div>
  );
}

export default Card;
