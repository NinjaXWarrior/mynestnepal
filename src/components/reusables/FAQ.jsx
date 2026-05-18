"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";

function FAQ({ menuItem, primaryColor = "#2246EE" }) {
  return (
    <section className="px-4 lg:px-16 my-14 w-full md:w-[70%] mx-auto">
      <div className="container mx-auto md:4/4">
        <h2
          className={
            "text-[22px] sm:text-3xl md:text-4xl font-bold capitalize pb-12 border-b border-[#e5e7eb] text-center " +
            poppinsfont
          }
          id="faqs"
        >
          frequently asked questions{" "}
          <span
            style={{
              color: primaryColor,
            }}
          >
            (FAQ):
          </span>
        </h2>
        <Accordion type="single" collapsible>
          {menuItem.map((item, index) => (
            <AccordionItem
              value={item.question}
              key={index}
              className="text-start"
            >
              <AccordionTrigger
                className={cn(
                  "text-start font-medium text-[#111111] text-lg sm:text-[20px] cursor-pointer",
                  poppinsfont
                )}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                className={cn(
                  "text-sm sm:text-[16px] leading-6 sm:leading-8",
                  poppinsfont
                )}
              >
                <div dangerouslySetInnerHTML={{ __html: item.answer }}></div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQ;
