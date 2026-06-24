"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

function FAQ({ menuItem, primaryColor = "#2246EE" ,containerClass ="pb-14"}) {
  return (
<<<<<<< Updated upstream
    <section className={`px-4 lg:px-16  w-full md:w-[70%] mx-auto ${containerClass}`}>
=======
    <section className="px-4 lg:px-16 py-14 w-full md:w-[70%] mx-auto">
>>>>>>> Stashed changes
      <div className="container mx-auto md:4/4">
        <h2
          className={
            "text-[22px] sm:text-3xl md:text-4xl lg:text-5xl font-semibold capitalize pb-12  text-center "
          }
          id="faqs"
        >
          frequently asked questions &nbsp;
          <span
          >
            (FAQ):
          </span>
        </h2>
        <Accordion type="single" collapsible className="divide-y divide-[#e5e7eb]">
          {menuItem.map((item, index) => (
            <AccordionItem
              value={item.question}
              key={index}
              className="text-start"
            >
              <AccordionTrigger
                className={cn(
                  "text-start font-normal text-[#111111] text-lg sm:text-[22px] cursor-pointer"
                )}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                className={cn(
                  "text-sm sm:text-[18px] leading-6 sm:leading-8"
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