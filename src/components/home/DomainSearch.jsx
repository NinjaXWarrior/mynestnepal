"use client";

import React, { useEffect } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";

const DomainSearch = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");
  const [tdl, setTdl] = React.useState(".com");

  useEffect(() => {
    if (tdl != "specify") {
      return setActionQuery(
        "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
          domain +
          tdl
      );
    }
    return setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain
    );
  }, [domain, tdl]);

  return (
    <div className="bg-[#1D4191] text-white">
      <div className="w-full flex items-center justify-center">
        <div className="container py-14 max-w-[1300px]">
          <div className="font-[500]">Domain Names</div>
          <div className={"font-[700] text-4xl mt-2 " + sourceserifprofont}>
            Every Great Idea Starts with a Great Name.
          </div>
          <div className="font-[500] mt-2">
            Your Domain Name is your Website Address. While .com Names are the
            most Popular, Explore .org, .tech, .co and more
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
                <select
                  onChange={(e) => {
                    setTdl(e.target.value);
                  }}
                  className="absolute right-0 top-3 border-none outline-none pe-1 me-2 text-black"
                >
                  <option value=".com">.com</option>
                  <option value=".net">.net</option>
                  <option value=".org">.org</option>
                  <option value=".xyz">.xyz</option>
                  <option value="specify">specify</option>
                </select>
              </div>
              <button className="ms-4 bg-black text-white px-10 md:px-20 hover:scale-[1.04] transition-all duration-300 ease-in-out">
                search
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DomainSearch;
