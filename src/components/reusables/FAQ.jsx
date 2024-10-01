"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { sourceserifprofont } from "../font/sourceserifpro";

function FAQ({ menuItem }) {
  return (
    <section class="px-4 lg:px-16 py-20 w-full md:w-2/3 mx-auto">
      <div class="container mx-auto md:4/4">
        <h2
          class={
            "text-3xl md:text-4xl font-bold capitalize pb-12 border-b border-grey-300 text-center " +
            sourceserifprofont
          }
          id="faqs"
        >
          frequently asked questions{" "}
          <span className="text-primaryBlue">FAQ:</span>
        </h2>
        <Accordion type="single" collapsible>
          {menuItem.map((item, index) => (
            <AccordionItem
              value={item.question}
              key={index}
              className="text-start"
            >
              <AccordionTrigger className="text-start">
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
