import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function NewBenefit({ title }) {
  return (
    <div className="container my-14">
      <div>
        <div className="text-center">
          <h2
            className={
              "text-[22px] sm:text-4xl font-[700] sm:leading-[44px] md:leading-[48px] " +
              montserratfont
            }
          >
            {title ? title : "Benefits of Python Hosting"}
          </h2>
          <h3
            className={
              "text-[#707070] mt-2 md:mt-[20px] text-sm sm:text-base leading-6 font-[400] " +
              poppinsfont
            }
          >
            Optimize your website with our secure, high-performance Python-based
            hosting—tailored for Django, Flask, and more.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-[#A8D1E7] rounded-2xl row-span-2 overflow-hidden">
            <div className="p-6">
              <p className={"text-lg sm:text-xl font-semibold " + poppinsfont}>
                Real time collaboration
              </p>
              <p
                className={
                  "text-[#252222] mt-1 text-sm sm:text-base " + dmsansfont
                }
              >
                Seamless Teamwork with Instant Updates
              </p>
            </div>
            <div className="flex items-center justify-start">
              <Image
                src="/images/optimized/python/box.png"
                width={577}
                height={600}
                alt="Real time collaboration"
              />
            </div>
          </div>

          <div className="bg-[#B3DBD8] rounded-2xl overflow-hidden">
            <div className="p-6">
              <p className={"text-lg sm:text-xl font-semibold " + poppinsfont}>
                Community Support
              </p>
              <p
                className={
                  "text-[#252222] mt-1 text-sm sm:text-base " + dmsansfont
                }
              >
                Avoid launching unapproved content
              </p>
            </div>

            <div className="flex justify-center h-full">
              <Image
                width={500}
                height={182}
                src="/images/optimized/python/convo.svg"
                alt="Community Support"
              />
            </div>
          </div>

          <div className="bg-[#FEE5E0] overflow-hidden rounded-2xl">
            <div className="p-6">
              <p className={"text-lg sm:text-xl font-semibold " + poppinsfont}>
                Staging
              </p>
              <p
                className={
                  "text-[#252222] mt-1 text-sm sm:text-base " + dmsansfont
                }
              >
                Avoid launching unapproved content
              </p>
            </div>
            <div className="flex items-center justify-end h-full ">
              <Image
                width={400}
                height={204}
                alt="staging"
                src="/images/optimized/python/staging.png"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6">
              <p className={"text-lg sm:text-xl font-semibold " + poppinsfont}>
                Version Control
              </p>
              <p
                className={
                  "text-[#252222] mt-1 text-sm sm:text-base " + dmsansfont
                }
              >
                Each deploy gets its own unique link. Rollback to any previous
                deploy in seconds.
              </p>
            </div>
            <div className="flex justify-center items-center h-full">
              <Image
                src="/images/optimized/python/version.svg"
                width={355}
                height={264}
                alt="version"
              />
            </div>
          </div>

          <div className="bg-[url('/images/optimized/python/bluebg.png')] bg-center bg-cover rounded-2xl overflow-hidden min-h-[400px]">
            <div className="p-6">
              <p className={"text-lg sm:text-xl font-semibold " + poppinsfont}>
                Scalability
              </p>
              <p
                className={
                  "text-[#252222] mt-1 text-sm sm:text-base " + dmsansfont
                }
              >
                Pages optimized for fast performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewBenefit;
