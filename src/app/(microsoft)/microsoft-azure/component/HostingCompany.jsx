"use client";
import React, { useState } from "react";
import Image from "next/image";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import { Search } from "lucide-react";

const HostingCompany = () => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");

  return (
    <div className="container my-12">
      <div className="bg-gradient-to-br from-[#237AEE] to-[#3B58CE] rounded-2xl pt-6 sm:pt-10 md:pt-12">
        <div className="text-center space-y-2 p-6">
          <p
            className={`font-medium text-sm sm:text-base lg:leading-[22.4px] text-white/50 ${poppinsfont}`}
          >
            Book a demo
          </p>
          <h2
            className={`font-bold text-[22px] sm:text-[28px] md:text-[38px] lg:leading-[44px] text-white ${montserratfont}`}
          >
            We’re not just another hosting company
          </h2>
          <p
            className={`font-normal text-lg leading-[28.4px] text-white max-w-[780px] mx-auto pb-8 ${dmsansfont}`}
          >
            Nest Nepal stands out as your localized support for everything
            cloud, domains, software & more. Join the 10000+ today and begin
            your digital journey.
          </p>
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
            className="flex ps-3 pe-2.5 py-2 bg-white rounded-md items-center justify-between w-full md:w-8/12 mx-auto"
          >
            <div
              className={
                "py-2 flex justify-between w-full outline-none " + dmsansfont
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
              <Button
                type="submit"
                aria-label="Search"
                className="bg-[#2C77F4] text-white"
                
              >
                <span className="hidden md:inline">Search</span>
                <Search className="md:hidden w-5 h-5" />
              </Button>
            </div>
          </form>
        </div>
        <div className="hidden md:flex justify-center items-end">
          <Image
            src="/images/optimized/microsoft-azure/demo.png"
            height={320}
            width={950}
            alt="Demo"
            className="mt-12"
          />
        </div>
      </div>
    </div>
  );
};

export default HostingCompany;