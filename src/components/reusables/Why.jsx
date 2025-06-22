"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";
import { montserratfont } from "../font/montserrat";
import Link from "next/link";
import Button from "./Button";

const Why = () => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");
  return (
    <div className="container my-12">
      <div className="bg-gradient-to-r from-[#247CEF] to-[#1057DD] grid grid-cols-1 xl:grid-cols-10 gap-8 rounded-2xl">
        <div className="lg:col-span-4 px-6 py-10 p flex flex-col items-center justify-center">
          <div>
            <h2
              className={
                "font-[700] text-[22px] sm:text-4xl lg:text-[50px] sm:leading-[44px] lg:leading-[60px] pb-2 sm:pb-4 text-white  lg:max-w-[400px] " +
                montserratfont
              }
            >
              Why go with Nest Nepal?
            </h2>
            <p
              className={
                "text-sm sm:text-base leading-7 pb-5 w-full lg:max-w-[460px] text-white " +
                poppinsfont
              }
            >
              We believe the best technology is only as effective as the team
              behind it. That's why we provide expert support and so much more.
            </p>
            <div className="w-full flex items-center justify-start gap-4 flex-wrap">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!knowledgebaseSearch)
                    return toast.error("Please enter a search term !");
                  if (knowledgebaseSearch.split(" ").length > 1) {
                    return toast.error("Please enter a single word !");
                  }

                  window.location.href = `https://myaccount.nestwebhost.com/knowledgebase/search/${knowledgebaseSearch}`;
                }}
                className="flex ps-3 pe-2.5 py-2 bg-white rounded-md items-center justify-between w-full md:w-8/12"
              >
                <div
                  className={
                    "py-2 flex justify-between w-full outline-none " +
                    dmsansfont
                  }
                >
                  <input
                    placeholder="Search Knowledgebase"
                    className={"outline-none w-full " + dmsansfont}
                    value={knowledgebaseSearch}
                    onChange={(e) => setKnowledgebaseSearch(e.target.value)}
                  />
                </div>
                <div className="ml-4">
                  {/* <button
                    type="submit"
                    aria-label="Search"
                    className={
                      "bg-gradient-to-r from-[#247CEF] to-[#1057DD] text-white px-4 py-3 rounded-md font-[500] hover:scale-[1.03] transition-all ease-in-out duration-300 text-sm leading-4 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Search
                  </button> */}
                  <Button
                    type="submit"
                    aria-label="Search"
                    className="bg-gradient-to-r from-[#247CEF] to-[#1057DD] text-white leading-4 text-sm"
                  >
                    Search
                  </Button>
                </div>
              </form>
              {/* <button
                aria-label="Open live chat support"
                type="button"
                onClick={() => {
                  window?.$chatwoot.toggle();
                }}
                className={
                  "bg-white px-8 md:px-6 py-2.5 md:py-4 text-[#1057DD] hover:scale-[1.03] duration-300 transition-all ease-in-out rounded-md font-[600] text-[15px] " +
                  dmsansfont
                }
              >
                Chat Now
              </button> */}
              <Button
                aria-label="Open live chat support"
                type="button"
                onClick={() => {
                  window?.$chatwoot.toggle();
                }}
                className="text-[#1057DD] bg-white py-2.5 md:!py-4"
              >
                Chat Now
              </Button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 hidden xl:flex justify-evenly items-end h-full">
          <Image
            width={900}
            height={400}
            src="/images/optimized/home/latestwhy.png"
            alt="Team working together with technology to illustrate services"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};

export default Why;
