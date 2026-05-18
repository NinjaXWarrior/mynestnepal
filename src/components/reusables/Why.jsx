"use client";
import Image from "next/image";
import { useState } from "react";
import Button from "./Button";

const Why = ({
  content = "We believe the best technology is only as effective as the team behind it. That's why we provide expert support and so much more.",
  title = "Why go with Nest Nepal?",
}) => {
  const [knowledgebaseSearch, setKnowledgebaseSearch] = useState("");

  return (
    <div className="container p-8 lg:p-10">
      <div className="relative w-full min-h-153.75 rounded-2xl sm:rounded-none sm:min-h-75 md:min-h-112.5 lg:min-h-[450px] 2xl:min-h-[500px] py-7 md:py-10 lg:py-12  overflow-hidden px-4 content-start sm:content-center ">
        {/* Background Image */}
        <Image
          src="/images/optimized/why/why_bg.png"
          alt="Home banner background"
          fill
          priority={95}
          className="object-cover object-center sm:block hidden rounded-2xl"
        />

        <Image
          src="/images/optimized/why/search_mobile.png"
          alt="Home banner background"
          fill
          priority={95}
          className="object-cover object-center block sm:hidden"
        />

        {/* Content */}
        <section>
          <div className="relative z-10 w-full sm:w-[60%] xl:w-[40%] 2xl:w-[35%] space-y-6 px-2 lg:px-6">
            <h2 className="text-[24px] sm:text-[32px] lg:text-[48px] font-semibold leading-[110%] text-white sm:w-[75%] 2xl:w-[80%]">
              {title}
            </h2>
            <p className="font-normal text-[16px] leading-[130%] tracking-normal text-white lg:text-justify">
              Ready to grow? With fast and secure web hosting in Nepal, your
              business can reach more customers and perform better every day.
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
                className="flex pl-2.5 sm:pl-4 pr-0.5 sm:pr-2 py-0.5 sm:py-2 bg-white rounded-lg md:rounded-xl items-center justify-between w-full"
              >
                <div
                  className={"py-2 flex justify-between w-full outline-none "}
                >
                  <input
                    placeholder="Search Knowledgebase"
                    className={
                      "outline-none w-full text-[14px] sm:text-[15px] "
                    }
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
                    Search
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
