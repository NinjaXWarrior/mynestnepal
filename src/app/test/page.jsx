import { poppinsfont } from "@/components/font/poppins";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="p-10">
      <h1 className={`${poppinsfont} text-[24px] font-[600]`}>Recent Blogs</h1>
      <div className="grid grid-cols-5 gap-10 mt-10">
        <div className="border border-gray-300 flex flex-col items-center justify-center rounded-lg">
          <div className="relative h-[200px] w-full">
            <Image src="/images/home/fs1.png" fill objectFit="cover" />
          </div>
          <div className="py-2 px-4 mt-6 flex flex-col items-start justify-start w-full">
            <div className={`${poppinsfont} font-[600] text-gray-600`}>
              Title
            </div>
            <div
              className={`line-clamp-2 mt-2 ${poppinsfont} text-gray-500 text-[14.5px]`}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              dicta quidem ad. Nesciunt, et! Necessitatibus reiciendis sit quia
              doloribus praesentium nobis exercitationem harum velit soluta, ad
              recusandae, nemo repellat dolore?
            </div>
            <div className="mt-4">
              <button
                className={`group bg-black text-white ${poppinsfont} px-5 py-1.5 flex justify-center items-center w-fit gap-2 text-[14.5px] rounded-lg`}
              >
                <div className="flex group-hover:translate-x-2 transition-all ease-in-out duration-300">
                  Read More
                  <div className="group-hover: transition-all ease-in-out duration-300">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            </div>
            <div className={`${poppinsfont} text-[10px] w-full text-end mt-4`}>
              Posted on: 2022-02-02
            </div>
          </div>
        </div>
        <div className="border border-gray-300 flex flex-col items-center justify-center rounded-lg">
          <div className="relative h-[200px] w-full">
            <Image src="/images/home/fs1.png" fill objectFit="cover" />
          </div>
          <div className="py-2 px-4 mt-6 flex flex-col items-start justify-start w-full">
            <div className={`${poppinsfont} font-[600] text-gray-600`}>
              Title
            </div>
            <div
              className={`line-clamp-2 mt-2 ${poppinsfont} text-gray-500 text-[14.5px]`}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              dicta quidem ad. Nesciunt, et! Necessitatibus reiciendis sit quia
              doloribus praesentium nobis exercitationem harum velit soluta, ad
              recusandae, nemo repellat dolore?
            </div>
            <div className="mt-4">
              <button
                className={`group bg-black text-white ${poppinsfont} px-5 py-1.5 flex justify-center items-center w-fit gap-2 text-[14.5px] rounded-lg`}
              >
                <div className="flex group-hover:translate-x-2 transition-all ease-in-out duration-300">
                  Read More
                  <div className="group-hover: transition-all ease-in-out duration-300">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            </div>
            <div className={`${poppinsfont} text-[10px] w-full text-end mt-4`}>
              Posted on: 2022-02-02
            </div>
          </div>
        </div>
        <div className="border border-gray-300 flex flex-col items-center justify-center rounded-lg">
          <div className="relative h-[200px] w-full">
            <Image src="/images/home/fs1.png" fill objectFit="cover" />
          </div>
          <div className="py-2 px-4 mt-6 flex flex-col items-start justify-start w-full">
            <div className={`${poppinsfont} font-[600] text-gray-600`}>
              Title
            </div>
            <div
              className={`line-clamp-2 mt-2 ${poppinsfont} text-gray-500 text-[14.5px]`}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              dicta quidem ad. Nesciunt, et! Necessitatibus reiciendis sit quia
              doloribus praesentium nobis exercitationem harum velit soluta, ad
              recusandae, nemo repellat dolore?
            </div>
            <div className="mt-4">
              <button
                className={`group bg-black text-white ${poppinsfont} px-5 py-1.5 flex justify-center items-center w-fit gap-2 text-[14.5px] rounded-lg`}
              >
                <div className="flex group-hover:translate-x-2 transition-all ease-in-out duration-300">
                  Read More
                  <div className="group-hover: transition-all ease-in-out duration-300">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            </div>
            <div className={`${poppinsfont} text-[10px] w-full text-end mt-4`}>
              Posted on: 2022-02-02
            </div>
          </div>
        </div>
        <div className="border border-gray-300 flex flex-col items-center justify-center rounded-lg">
          <div className="relative h-[200px] w-full">
            <Image src="/images/home/fs1.png" fill objectFit="cover" />
          </div>
          <div className="py-2 px-4 mt-6 flex flex-col items-start justify-start w-full">
            <div className={`${poppinsfont} font-[600] text-gray-600`}>
              Title
            </div>
            <div
              className={`line-clamp-2 mt-2 ${poppinsfont} text-gray-500 text-[14.5px]`}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              dicta quidem ad. Nesciunt, et! Necessitatibus reiciendis sit quia
              doloribus praesentium nobis exercitationem harum velit soluta, ad
              recusandae, nemo repellat dolore?
            </div>
            <div className="mt-4">
              <button
                className={`group bg-black text-white ${poppinsfont} px-5 py-1.5 flex justify-center items-center w-fit gap-2 text-[14.5px] rounded-lg`}
              >
                <div className="flex group-hover:translate-x-2 transition-all ease-in-out duration-300">
                  Read More
                  <div className="group-hover: transition-all ease-in-out duration-300">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            </div>
            <div className={`${poppinsfont} text-[10px] w-full text-end mt-4`}>
              Posted on: 2022-02-02
            </div>
          </div>
        </div>
        <div className="border border-gray-300 flex flex-col items-center justify-center rounded-lg">
          <div className="relative h-[200px] w-full">
            <Image src="/images/home/fs1.png" fill objectFit="cover" />
          </div>
          <div className="py-2 px-4 mt-6 flex flex-col items-start justify-start w-full">
            <div className={`${poppinsfont} font-[600] text-gray-600`}>
              Title
            </div>
            <div
              className={`line-clamp-2 mt-2 ${poppinsfont} text-gray-500 text-[14.5px]`}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
              dicta quidem ad. Nesciunt, et! Necessitatibus reiciendis sit quia
              doloribus praesentium nobis exercitationem harum velit soluta, ad
              recusandae, nemo repellat dolore?
            </div>
            <div className="mt-4">
              <button
                className={`group bg-black text-white ${poppinsfont} px-5 py-1.5 flex justify-center items-center w-fit gap-2 text-[14.5px] rounded-lg`}
              >
                <div className="flex group-hover:translate-x-2 transition-all ease-in-out duration-300">
                  Read More
                  <div className="group-hover: transition-all ease-in-out duration-300">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            </div>
            <div className={`${poppinsfont} text-[10px] w-full text-end mt-4`}>
              Posted on: 2022-02-02
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
