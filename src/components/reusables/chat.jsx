import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const SalesChat = () => {
  return (
    <div className="my-12 container">
      <div className="bg-gradient-to-r from-[#2548EF] to-[#4566FE] grid grid-cols-1 xl:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-start p-10">
          <div>
            <p
              className={
                " font-semibold text-5xl leading-[60px] text-white py-2 " +
                poppinsfont
              }
            >
              Let's work together !
            </p>
            <p
              className={
                " text-lg leading-8 text-white pt-2 pb-4 max-w-[600px] font-[300] " +
                dmsansfont
              }
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
              adipisci aperiam ducimus dolor sed dicta possimus itaque maxime
              corporis.
            </p>

            <div
              className={
                "my-4 flex flex-wrap gap-4 font-semibold text-sm leading-7 text-center " +
                poppinsfont
              }
            >
              <button className="flex gap-2 text-[#1F1F1F] bg-white rounded-full px-8 py-2 justify-center items-center hover:scale-[1.03]  transition-all duration-300 ease-in-out">
                Call us <ArrowRight size={20} />
              </button>
              <button className="flex gap-2 text-white rounded-full px-6 py-2 justify-center items-center border border-white hover:scale-[1.03] transition-all duration-300 ease-in-out hover:bg-white hover:text-black">
                Email us <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden xl:flex justify-end items-end ">
          <Image
            src="/images/cloud-hosting/adobeplan/saleschat.png"
            height={361}
            width={760}
            alt="Sales Chat"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SalesChat;
