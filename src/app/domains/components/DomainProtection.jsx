import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Check } from "lucide-react";

import Image from "next/image";

export default function DomainPrivacy() {
  return (
    <div className="container">
      <div className="text-center">
        <h2
          className={
            "text-3xl md:text-4xl leading-8 text-[#242424] font-[700] " +
            montserratfont
          }
        >
          Why Domain Privacy + Protection?
        </h2>
        <p
          className={
            "text-gray-600 mt-2 font-[500] text-base leading-5 " + poppinsfont
          }
        >
          Hide your personal information, protect your domain and website.
        </p>
      </div>
      <div className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          <div className="xl:w-full text-left">
            <ul className="mt-6 space-y-2">
              {[
                "Prevent compromise of your personal information",
                "Stop domain-related junk email, spam, or phone calls",
                "Deter against potential stalkers or harassment",
                "Protect against unauthorized access to your website and domain",
              ].map((item, index) => (
                <li
                  key={index}
                  className={
                    " flex items-center font-[400] text-base leading-6 " +
                    dmsansfont
                  }
                >
                  <span className="px-1 text-green-600">
                    <Check />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p
              className={"mt-6 text-xl font-[500] text-[#242424] " + dmsansfont}
            >
              Protect your privacy. Secure your domain and website.
            </p>
            <button
              className={
                "mt-6 px-6 py-3 bg-gradient-to-r from-[#1F43ED] to-[#4969FF] font-[700] text-sm leading-4 text-white hover:shadow-md hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                dmsansfont
              }
            >
              GET STARTED
            </button>
          </div>
          <div className="w-full xl:flex hidden">
            <Image
              src="/images/domains/privacy.svg"
              alt="Domain Privacy Protection"
              width={430}
              height={255}
              className="rounded-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
