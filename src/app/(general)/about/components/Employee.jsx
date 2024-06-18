import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

function Employee(props) {
  return (
    <div href={props.Linkedin}>
      <div
        class="h-[300px] md:h-[380px] w-[100%] rounded-2xl overflow-hidden bg-cover bg-center group"
        style={{ backgroundImage: `url(${props.Picture})` }}
      >
        <div class="group-hover:opacity-0 w-full h-full bg-gradient-to-t from-[#1818B3] via-[75%] via-[#ffffff00] to-[#ffffff00] transition-all duration-1000 ease-in-out flex flex-col justify-end p-4">
          <h2 class={"font-[500] text-[18px] text-white " + poppinsfont}>
            {/* {props.Name} */}
            {props.Position}
          </h2>
          <p class={"text-[#E3E3E3] font-[400] text-[14px] " + poppinsfont}>
            {/* {props.Position} */}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Employee;

// bg-blue-600/25
