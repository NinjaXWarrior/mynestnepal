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
    <section className="my-14 max-w-full lg:max-w-[70%] mx-auto">
      <div className="container mx-auto">
        <h2
          className={cn(
            "text-[24px] sm:text-3xl md:text-[36px] font-semibold text-[#111111] pb-10 text-left",
            poppinsfont
          )}
          id="faqs"
        >
          Frequently Asked Questions (FAQs)
        </h2>

        <Accordion type="single" collapsible className="w-full flex flex-col">
          {menuItem.map((item, index) => (
            <AccordionItem
              value={item.question}
              key={index}
              // ── Border is on the ITEM, not the trigger ──
              // This means it sits below the answer when open, below the
              // question when closed — it always appears at the bottom of
              // whichever content is currently visible.
              className="text-start border-b border-[#e5e7eb]"
            >
              <AccordionTrigger
                className={cn(
                  // Remove border-b from trigger — border lives on item now
                  "text-start font-medium text-[#111111] text-base sm:text-[19px] py-5 hover:no-underline transition-all group [&>svg]:hidden justify-between items-center cursor-pointer font-semibold",
                  poppinsfont
                )}
              >
                <span>{item.question}</span>

                {/*
                  Equal-size +/- icons:
                  Both are the same element size (w-5 h-5) and use the same
                  font-size so they render at identical dimensions.
                  The minus (—) and plus (+) are replaced with SVG lines so
                  there is no font rendering variance between them.
                */}
                <span className="shrink-0 ml-4 w-5 h-5 flex items-center justify-center select-none">
                  {/* Minus — two horizontal lines (visible when open) */}
                  <svg
                    className="hidden group-data-[state=open]:block"
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    aria-hidden="true"
                  >
                    <line x1="2" y1="8" x2="14" y2="8" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  {/* Plus — cross (visible when closed) */}
                  <svg
                    className="block group-data-[state=open]:hidden"
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    aria-hidden="true"
                  >
                    <line x1="8" y1="2" x2="8" y2="14" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="2" y1="8" x2="14" y2="8" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </AccordionTrigger>

              <AccordionContent
                className={cn(
                  "text-[#333333] text-[15px] sm:text-[16px] leading-relaxed max-w-full lg:max-w-[85%]",
                  poppinsfont
                )}
              >
                {/* pt inside content so there's breathing room between Q and A */}
                <div className="pt-1 pb-5">
                  <div dangerouslySetInnerHTML={{ __html: item.answer }} />
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQ;