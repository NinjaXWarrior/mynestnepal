"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";

const Why = () => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");
  return (
    <div className="bg-gradient-to-r from-[#C9D5EB] from-60% to-[#FFFFFF] my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 container gap-8">
        <div className="hidden lg:flex justify-evenly items-end h-full pt-10">
          <Image
            width={700}
            height={400}
            src="/images/cloud-hosting/azure/asia.png"
            alt="lt"
          />
        </div>
        <div className="py-10 flex flex-col items-start justify-center">
          <Image
            className=" object-contain "
            src="/images/cloud-hosting/azure/nest.png"
            alt="nestlogo"
            height={25.02}
            width={191}
          />
          <h2
            className={
              "font-bold text-4xl lg:text-5xl leading-[48px] lg:leading-[60px] pt-10 pb-4 text-black lg:max-w-[500px] " +
              poppinsfont
            }
          >
            Why go with
            <span className="text-[#2347EF]"> Nest Nepal?</span>
          </h2>
          <p
            className={
              "text-[14.5px] leading-7 pb-5 w-full lg:max-w-lg " + poppinsfont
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
              className="flex ps-3 pe-2.5 py-2 bg-white rounded-md items-center justify-between w-full md:w-2/4"
            >
              <div
                className={
                  "py-2 flex justify-between w-full outline-none " + dmsansfont
                }
              >
                <input
                  placeholder="Search Knowledgebase"
                  className="outline-none w-full"
                  value={knowledgebaseSearch}
                  onChange={(e) => setKnowledgebaseSearch(e.target.value)}
                />
              </div>
              <div className="ml-4">
                <button
                  type="submit"
                  className={
                    "bg-black text-white px-4 py-3 rounded-md font-[500] hover:scale-[1.03] transition-all ease-in-out duration-300 text-sm leading-4 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Search
                </button>
              </div>
            </form>
            <button
              onClick={() => {
                window?.$chatwoot.toggle();
              }}
              className={
                "bg-[#111111] px-8 md:px-12 py-2.5 md:py-4 text-white hover:scale-[1.03] duration-300 transition-all ease-in-out rounded-md font-medium text-[15px] " +
                dmsansfont
              }
            >
              Chat Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Why;
