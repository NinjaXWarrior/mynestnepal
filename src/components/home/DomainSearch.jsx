"use client";

import React, { useEffect } from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import { Search } from "lucide-react";

const DomainSearch = () => {
  const [domain, setDomain] = React.useState("");
  const [actionQuery, setActionQuery] = React.useState("");

  const [isMobile, setIsMobile] = React.useState(false);

  useEffect(() => {
    if (window?.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  useEffect(() => {
    return setActionQuery(
      "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=" +
        domain
    );
  }, [domain]);

  return (
    <div className="px-0 md:px-8">
      <div className="bg-primaryBlue text-white bg-[url(/images/optimized/other/journeybg1.webp)] bg-bottom bg-no-repeat bg-contain md:container px-6 md:px-0 rounded-[2px]">
        <div className="w-full flex items-center justify-center">
          <div className="w-full py-14 max-w-[1300px] flex flex-col items-center justify-center">
            <div
              className={
                "font-[500] text-[#FFFFFF] border rounded-lg px-2 py-1 " +
                poppinsfont 
              }
            >
              Secure Your Domain
            </div>
            <h2
              className={
                "font-[700] text-4xl md:text-5xl mt-4 w-full text-center " +
                sourceserifprofont
              }
            >
              Start Building Your Online Nest Today !
            </h2>
            {/* <div className={"font-[500] mt-4 max-w-[700px] " + poppinsfont}>
            Your Domain Name is your Website Address. While .com Names are the
            most Popular, Explore .org, .tech, .co and more.
          </div> */}
            <div className="w-full mt-5 flex items-center justify-center">
              <form
                method="post"
                action={actionQuery}
                className="flex w-full max-w-[1000px] relative"
              >
                <div className="relative w-full">
                  <input
                    className="w-full px-3 py-[14px] border-none outline-none text-black bg-white transition duration-500 rounded-[2px]"
                    placeholder="Find Your Dream Domain"
                    type="text"
                    onChange={(e) => setDomain(e.target.value)}
                  />
                </div>
                <button className={`ms-4 bg-black text-white ${isMobile && "!px-2"} px-10 md:px-20 py-2 rounded-[2px] transition-all duration-300 ease-in-out absolute right-2 top-[50%] -translate-y-[50%]`}>
                  {isMobile ? (
                    <>
                      <Search size={20} />
                    </>
                  ) : (
                    "Search"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DomainSearch;
