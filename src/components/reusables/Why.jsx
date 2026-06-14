"use client";
import Image from "next/image";
import { useState } from "react";
import Button from "./Button";
import homeData from "@/data/home.json";
import { toast } from "react-toastify";

const { title, content, description, search_placeholder, search_btn, bg_desktop, bg_mobile } = homeData.why_nest_nepal;
const Why = ({
  sectionTitle = title,
  sectionContent = content,
  sectionDescription = description,
}) => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");

  return (
    <div className="container sm:p-8 lg:p-10 mb-12 md:mb-16 xl:px-0">
      <div className="relative w-full min-h-153.75 rounded-2xl sm:rounded-none sm:min-h-75 md:min-h-112.5 lg:min-h-[400px] 2xl:min-h-[420px] py-7 md:py-10 lg:py-12 overflow-hidden px-4 content-start sm:content-center">
        <Image
          src={bg_desktop}
          alt="Home banner background"
          fill
          priority={95}
          className="object-cover object-center sm:block hidden rounded-2xl"
        />
        <Image
          src={bg_mobile}
          alt="Home banner background"
          fill
          priority={95}
          className="object-cover object-center block sm:hidden"
        />

        <section>
          <div className="relative z-10 w-full sm:w-[60%] xl:w-[40%] 2xl:w-[45%] space-y-4 px-2 lg:pl-6">
            <h2 className="text-white! sm:w-[75%] 2xl:w-full!">{sectionTitle}</h2>
            <p className="font-normal text-[18px] leading-[130%] tracking-normal text-white lg:text-justify">
              {sectionDescription}
            </p>

            <div className="w-full flex items-center justify-start gap-4 mt-8 flex-wrap">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!knowledgebaseSearch)
                    return toast.error("Please enter a search term !");
                  if (knowledgebaseSearch.split(" ").length > 1)
                    return toast.error("Please enter a single word !");
                  window.location.href = `https://myaccount.nestwebhost.com/knowledgebase/search/${knowledgebaseSearch}`;
                }}
                className="flex pl-2.5 sm:pl-4 pr-0.5 sm:pr-2 py-0.5 sm:py-2 bg-white rounded-lg md:rounded-xl items-center justify-between w-full"
              >
                <div className="py-2 flex justify-between w-full outline-none">
                  <input
                    placeholder={search_placeholder}
                    className="outline-none w-full text-[14px] sm:text-[15px]"
                    value={knowledgebaseSearch}
                    onChange={(e) => setKnowledgebaseSearch(e.target.value)}
                  />
                </div>
                <div className="ml-4">
                  <Button
                    type="submit"
                    aria-label="Search"
                    className="bg-linear-to-r from-[#247CEF] to-[#1057DD] text-white leading-4 text-sm"
                  >
                    {search_btn}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Why;