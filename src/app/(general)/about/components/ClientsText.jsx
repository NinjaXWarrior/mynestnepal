import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const ClientsText = () => {
  return (
    <div
      id="#about"
      className="container py-10 flex flex-col w-full items-start justify-center"
    >
      <div
        className={
          `text-[#242424] font-[700] text-[36px] ` + sourceserifprofont
        }
      >
        Meet Our Clients
      </div>
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 w-full gap-4 mt-4 font-[400] text-[16px] text-[#393939] leading-7 " +
          poppinsfont
        }
      >
        <div>
          At Nest Nepal, we're more than just a team of professionals—we're a
          family united by our passion for technology and our commitment to
          delivering exceptional service to our clients.
        </div>
        <div>
          Get to know the remarkable clients who inspire us and discover how
          their collaboration and trust drive our company forward.
        </div>
      </div>
    </div>
  );
};

export default ClientsText;
