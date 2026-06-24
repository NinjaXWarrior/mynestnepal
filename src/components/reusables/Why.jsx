"use client";
import homeData from "@/data/home.json";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";
import Button from "./Button";
import { ImageData } from "@/images/cloudinary";

const { title, content, description, search_placeholder, search_btn, bg_desktop, bg_mobile } = homeData.why_nest_nepal;
const Why = ({
  sectionTitle = title,
  sectionContent = content,
  sectionDescription = description,
  containerClass = "",
}) => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");

  return (
    <div className={`container  sm:p-8 lg:p-10 mb-12 md:mb-12  ${containerClass}`}>

      <div className="relative w-full  pb-8 rounded-3xl sm:min-h-75 md:min-h-112.5 lg:min-h-100 2xl:min-h-105 py-7 md:py-10 lg:py-12 overflow-hidden px-4 content-start sm:content-center bg-linear-to-br sm:bg-transparent from-[#1057DD] to-[#247CEF]">
        <Image
          src={ImageData.home.why}
          alt="Home banner background"
          fill
          priority={95}
          className="object-cover object-center sm:block hidden rounded-2xl"
        />


        <section>
<<<<<<< Updated upstream
          <div className="relative z-10 w-full sm:w-[50%] xl:w-[40%] space-y-4 px-2 lg:pl-6">
=======
          <div className="relative z-10 w-full sm:w-[50%] xl:w-[30%] 2xl:w-[40%] space-y-4 px-2 lg:pl-6">
>>>>>>> Stashed changes
            <h2 className="text-white! ">{sectionTitle}</h2>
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