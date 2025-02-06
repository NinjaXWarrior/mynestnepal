import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function NewBenefit() {
  return (
    <div className="container">
      <div className="py-10 ">
        <div className="text-center">
          <h1
            className={"text-4xl font-[700] leading-[48px]  " + montserratfont}
          >
            Benefits of Python Hosting
          </h1>
          <p
            className={
              "text-[#707070] mt-2 text-base leading-6 font-[400] " +
              poppinsfont
            }
          >
            Optimize your website with our secure, high-performance Python-based
            hosting—tailored for Django, Flask, and more.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10">
          <div className="bg-[#A8D1E7] rounded-2xl  row-span-2">
            <div className="px-6 py-4">
              <h2
                className={
                  "text-base leading-5 text-white font-semibold  " + poppinsfont
                }
              >
                Real time collaboration
              </h2>
              <p
                className={
                  "text-white text-xs leading-4 max-w-36 pt-2 " + dmsansfont
                }
              >
                Seamless teamwork with instant updates
              </p>
            </div>
            <div className="flex items-center justify-start">
              <Image
                src="/images/python/box.svg"
                width={577}
                height={600}
                alt="box"
              />
            </div>
          </div>

          <div className="bg-[#B3DBD8]  rounded-lg ">
            <div className="bg-[#B3DBD8] rounded-lg p-6 w-full h-full px-10">
              <h2
                className={"text-xl font-semibold text-white  " + poppinsfont}
              >
                Community Support
              </h2>
              <p className={"text-white  pt-5 " + dmsansfont}>
                Avoid launching unapproved content
              </p>

              <div className="flex  justify-center h-full">
                <Image
                  width={500}
                  height={182}
                  src="/images/python/convo.svg"
                  alt="conversation"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#FEE5E0] overflow-hidden  rounded-2xl ">
            <div className="p-6 ">
              <h2 className={"text-xl font-semibold " + poppinsfont}>
                Staging
              </h2>
              <p className={"text-[#252222]" + dmsansfont}>
                Avoid launching unapproved content
              </p>
            </div>
            <div className="flex items-center justify-end h-full ">
              <Image
                width={400}
                height={204}
                alt="staging"
                src="/images/python/staging.png"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md overflow-hidden">
            <h2 className="text-xl font-semibold">Version Control</h2>
            <p className="text-gray-600">
              Each deploy gets its own unique link. Rollback to any previous
              deploy in seconds.
            </p>
            <div className="flex justify-center items-center h-full">
              <Image
                src="/images/python/version.svg"
                width={355}
                height={264}
                alt="version"
              />
            </div>
          </div>

          <div className="bg-[url('/images/python/pinkbg.png')] bg-center bg-cover  ">
            <div className="p-6">
            <h2 className={"text-2xl text-white font-[600]  " + poppinsfont}>
              Scalability
            </h2>
            <p className="text-white">Pages optimized for fast performance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewBenefit;
