"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

function OurPlan() {
  return (
    <div className="container  py-12 ">
      <div className=" max-w-screen-xl mx-auto">
        <div className="  grid  md:grid-cols-10 items-center gap-8 bg-white shadow-lg rounded-lg p-6 border border-gray-200">
          <div className="col-span-7">
            <h2
              className={
                "text-[30px] font-[600] leading-[45px] mb-4 " + poppinsfont
              }
            >
              All our paid plans include:
            </h2>
            <ul
              className={
                "space-y-3 text-[#222222] font-[400] text-lg leading-6 " +
                dmsansfont
              }
            >
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <CheckCircle />
                </span>{" "}
                30-day dedicated onboarding service.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <CheckCircle />
                </span>{" "}
                Access to our bi-weekly webinars.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <CheckCircle />
                </span>{" "}
                Basic product training (Individuals / team members).
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <CheckCircle />
                </span>{" "}
                Support through phone, email, and live chat.*
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">
                  <CheckCircle />
                </span>{" "}
                Assistance with data import.
              </li>
            </ul>
            <p
              className={
                "text-sm text-[#535353] font-[400]  mt-4 " + dmsansfont
              }
            >
              Local taxes (VAT, GST, etc.) will be charged in addition to the
              prices mentioned.
            </p>
          </div>

          <div className="hidden xl:flex col-span-3 ">
            <Image
              src="/images/bigin/greengirl.png"
              alt="Thumbs up"
              width={350}
              height={400}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurPlan;
