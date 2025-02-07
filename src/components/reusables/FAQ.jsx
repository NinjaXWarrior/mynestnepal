"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { poppinsfont } from "../font/poppins";

function FAQ({ menuItem }) {
  return (
    <section class="px-4 lg:px-16 my-14 w-full md:w-1/2 mx-auto">
      <div class="container mx-auto md:4/4">
        <h2
          class={
            "text-3xl md:text-4xl font-bold capitalize pb-12 border-b border-grey-300 text-center " +
            poppinsfont
          }
          id="faqs"
        >
          frequently asked questions{" "}
          <span className="text-[#2246EE]">(FAQ):</span>
        </h2>
        <Accordion type="single" collapsible>
          {menuItem.map((item, index) => (
            <AccordionItem
              value={item.question}
              key={index}
              className="text-start"
            >
              <AccordionTrigger className="text-start font-[500]">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-7">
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
