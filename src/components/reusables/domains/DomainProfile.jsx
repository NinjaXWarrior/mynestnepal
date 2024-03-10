import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

function DomainProfile(props) {
  return (
    <div class="border-[0.6px] rounded-[12px]  p-6 flex flex-col hover:scale-[102%] hover:shadow transition duration-500 border-[#1818B3] overflow-hidden">
      <div class="domain-icon mb-2 h-[80px]">
        <img class="max-h-[80px]" src={props.imageURL} alt={props.altText} />
      </div>
      <span class={"text-md text-[#393939] " + poppinsfont}>
        Get the highly reputed name
      </span>
      <div className="pt-5 pb-3">
        <p className="text-5xl font-bold gap-3 text-[#393939]">
          <span className="text-lg">रू.</span>
          {props.price}
          <span className={"text-lg font-[300] " + poppinsfont}>/ yr</span>
        </p>
        <s className={"font-[500] text-[12px] text-[#707070] " + poppinsfont}>
          was Rs. {props.old}/ yr
        </s>
      </div>
      <Link href="#hero">
        <div class="add-to-cart w-full flex justify-center my-3">
          <button
            class={
              "w-full text-[#242424] border-[0.6px] border-primaryBlue rounded bg-[#ffffff] py-[10px] hover:bg-[#1818B3] transition-all duration-200 hover:text-white text-[14px] " +
              poppinsfont
            }
          >
            Check Availability
          </button>
        </div>
      </Link>
      <span class={"text-center w-full text-xs text-[#707070] " + poppinsfont}>
        *Renews at Rs. {props.renewPrice}/year
      </span>
    </div>
  );
}

export default DomainProfile;
