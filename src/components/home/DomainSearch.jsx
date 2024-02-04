"use client";

import React, { useEffect } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";

const DomainSearch = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");

  useEffect(() => {
    return setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain
    );
  }, [domain]);

  return (
    <div className="bg-primaryBlue text-white bg-[url(/images/other/journeybg.png)] bg-bottom bg-no-repeat bg-contain">
      <div className="w-full flex items-center justify-center">
        <div className="container py-14 max-w-[1300px]">
          <div className={"font-[500] text-[#FFFFFF] " + poppinsfont}>
            Domain Names
          </div>
          <div className={"font-[700] text-5xl mt-2 " + sourceserifprofont}>
            Every Great Idea Starts with a Great Name.
          </div>
          <div className={"font-[500] mt-4 max-w-[700px] " + poppinsfont}>
            Your Domain Name is your Website Address. While .com Names are the
            most Popular, Explore .org, .tech, .co and more.
          </div>
          <div className="w-full mt-10 flex">
            <form method="post" action={actionQuery} className="flex w-full">
              <div className="relative w-full">
                <input
                  className="w-full p-3 border-none outline-none text-black bg-white hover:scale-105 transition duration-500"
                  placeholder="Enter your name here"
                  type="text"
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>
              <button className="ms-4 bg-black text-white px-10 md:px-20 hover:scale-[1.04] transition-all duration-300 ease-in-out">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DomainSearch;
