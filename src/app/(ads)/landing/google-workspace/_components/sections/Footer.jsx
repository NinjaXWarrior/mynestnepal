"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Modal from "../modals/quotemodal";

export default function Footer() {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  return (
    <footer className="sm:px-4 sm:m-4 rounded-b-none relative overflow-hidden sm:rounded-b-2xl rounded-2xl  ">
      <div className="absolute inset-0 pointer-events-none ">
        <div className="h-full w-full relative">
          <Image
            src={"/ads/banner.svg"}
            alt="banner"
            fill
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="min-h- pb-20 pt-16   md:pb-6 mx-auto relative flex flex-col justify-end text-white bg-linear-to-br rounded-b-none sm:rounded-b-2xl rounded-2xl overflow-hidden from-(--primary) via-(--primary) to-(--secondary)">
        <div className="px-4 sm:px-6 space-y-10 md:space-y-0 relative lg:px-16 w-full mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8 ">
            <div className="md:col-span-2 col-span-6  space-y-4">
              <div className="">
                <Image
                  src="/ads/nest-logo.png"
                  alt="nest logo"
                  width={300}
                  height={500}
                />
              </div>
            </div>
            <div className="md:col-span-2 col-span-6  relative z-20 hidden md:flex flex-col md:flex-row gap-8 justify-between lg:justify-evenly ">
              <div className="space-y-3  relative z-20">
                <p className="font-semibold text-lg">Nepal</p>
                <ul className="space-y-2">
                  <li>
                    Call Us: <Link href={"tel:+9779815111199"}>+977 981-511-1199</Link>
                  </li>
                  <li>
                    <Link href={"https://maps.app.goo.gl/5UtWe85hanyGnBHN9"} target="_blank" rel="noopener noreferrer">
                      Kupondole, Lalitpur, Nepal
                    </Link>
                  </li>
                  <li>
                    <Link href={"mailto:sales@nestnepal.com.np"}>sales@nestnepal.com.np</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className=" pt-10 absolute md:relative right-0 md:right-auto  top-1/2  -translate-y-1/2 md:translate-y-0 md:top-auto w-20 h-1/2 md:h-fit  z-50  pointer-events-none md:-mb-6 md:w-full ">
            <div className="w-full relative h-full    md:h-70 ">
              <Image
                src="/ads/footer.svg"
                fill
                alt="footer design"
                className="object-contain  md:object-contain scale-[6] md:scale-[1] opacity-30 md:opacity-50  rotate-270 md:rotate-0"
              />
            </div>
          </div>

          <div className=" relative z-30 flex flex-col md:flex-row gap-2 text-left justify-evenly sm:justify-between   mt-10 sm:mt-0 text-base md:gap-6 flex-wrap text-white">
            <p className="font-semibold md:font-normal text-lg md:text-base">
              <Link href={"https://nestnepal.com/g-suite/"}>Google Workspace{" "}</Link>
            </p>

            <ul className="flex flex-col md:flex-row gap-2 mt-4 md:mt-0 md:gap-6 md:items-center ">
              <li><Link href={"https://nestnepal.com/g-suite/"} target="_blank">Why Google Workspace?</Link></li>
              <li><Link href={"https://nestnepal.com/#plans"} target="_blank">Pricing</Link></li>
              <li
                className="sm:flex hidden gap-1 items-center cursor-pointer"
                onClick={() => setShowQuoteModal(true)}
              >
                Get A Quotation <ArrowUpRight />
              </li>

              <a href="#contact" className="sm:hidden">
                <li
                  className="flex sm:hidden gap-1 items-center cursor-pointer"
                >
                  Get A Quotation <ArrowUpRight />
                </li>
              </a>
            </ul>
          </div>

          <div className="md:col-span-2 md:hidden col-span-6  relative z-20 flex flex-col md:flex-row gap-8 justify-between lg:justify-evenly ">
            <div className="space-y-3  relative z-20">
              <p className="font-semibold text-lg">Nepal</p>
              <ul className="space-y-3 text-base md:text-lg">
                <li>
                  Call Us: <Link href={"tel:+9779815111199"}>+977 981-511-1199</Link>
                </li>
                <li>
                  <Link href={"https://maps.app.goo.gl/5UtWe85hanyGnBHN9"} target="_blank" rel="noopener noreferrer">
                    Kupondole, Lalitpur, Nepal
                  </Link>
                </li>
                <li>
                  <Link href={"mailto:sales@nestnepal.com.np"}>sales@nestnepal.com.np</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="absolute pointer-events-none inset-0 bg-linear-to-t from-(--primary) "></div>
      </div>
      {showQuoteModal && (
        <Modal isModalOpen={showQuoteModal} setIsModalOpen={setShowQuoteModal} />
      )}
    </footer>
  );
}
