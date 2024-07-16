import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

function Client(props) {
  return (
    <div className="h-[200px] group relative p-5 flex items-center justify-center rounded-2xl overflow-hidden">
      <div
        class="h-[150px] w-[100%] rounded-2xl overflow-hidden bg-contain bg-no-repeat bg-center"
        style={{ backgroundImage: `url(${props.Picture})` }}
      ></div>
      <div class="absolute bottom-0 group-hover:opacity-0 w-full h-[200px] bg-gradient-to-t from-[#1818B3] via-[60%] via-[rgba(24,24,179,0.1)] to-transparent transition-all duration-1000 ease-in-out flex flex-col justify-end p-4">
        <h2 class={"font-[500] text-[18px] text-white " + poppinsfont}>
          {/* {props.Name} */}
          {props.Title}
        </h2>
        <p class={"text-[#E3E3E3] font-[400] text-[14px] " + poppinsfont}>
          {/* {props.Position} */}
        </p>
      </div>
    </div>
  );
}

export default Client;

// bg-blue-600/25
