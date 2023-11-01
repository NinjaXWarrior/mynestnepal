import Link from "next/link";
import React from "react";

function DomainProfile(props) {
  return (
    <div class="border-[3px] rounded-md px-5 pt-10 pb-5 flex flex-col hover:scale-[103%] hover:shadow-xl transition duration-500">
      <div class="domain-icon mb-5 h-[80px]">
        <img class="max-h-[80px]" src={props.imageURL} alt={props.altText} />
      </div>
      <span class="text-md text-[#717070]">Get the highly reputed name</span>
      <div class="flex flex-col my-5">
        <div class="mb-3 flex items-center gap-3">
          <span class="text-sm text-[#373737] line-through flex items-center h-full">
            Rs.{props.old}
          </span>
          <span class="text-[#1660A9] text-[0.7rem] rounded-xl py-1 px-2 bg-[#EBE4FF]">
            Save Rs. {props.save}
          </span>
        </div>
        <span class="flex justify-center">
          <span class="text-3xl lg:text-5xl flex justify-center font-extrabold font-['source_sans_serif']">
            Rs. {props.price}
          </span>
          <span class="text-lg font-[500]">/yr*</span>
        </span>
      </div>
      <Link href="#hero">
        <div class="add-to-cart w-full flex justify-center my-3">
          <button class="w-full text-black border-[2px] border-black rounded bg-[#ffffff] py-3 hover:bg-[#111111] transition-all duration-200 hover:text-white">
            Check Availability
          </button>
        </div>
      </Link>
      <span class="renew-price text-xs my-3">
        *Renews at Rs. {props.renewPrice}/year
      </span>
    </div>
  );
}

export default DomainProfile;
