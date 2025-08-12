import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";

const AccessResources = () => {
  return (
    <div className="container py-12">
      <div className="grid gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-10">
          <div className="col-span-5 hidden lg:flex justify-center items-center">
            <Image
              src="/images/optimized/google-partner/accessgirl.png"
              width={423}
              height={507}
              alt=""
              className="max-w-full h-auto"
            />
          </div>
          <div className="col-span-5 flex flex-col justify-center items-start lg:text-left">
            <h2
              className={
                "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:leading-[40px] md:leading-[52px] text-[#12141D] max-w-[656px] " +
                poppinsfont
              }
            >
              Access Resources housed by Google around the world
            </h2>
            <div
              className={
                "font-[400] text-sm sm:text-base leading-6 sm:leading-7 text-[#12141D] max-w-[556px] " +
                dmsansfont
              }
            >
              <p className="py-6 md:py-8">
                With Nest Nepal, whether you're new to Google Cloud or looking
                to optimize your existing setup, we provide expert management to
                ensure your cloud environment is efficient, secure, and
                cost-effective.
              </p>
              <p>
                Ensure your Google Cloud infrastructure is optimized for your
                business needs with round-the-clock monitoring by certified
                experts, guaranteeing uptime and performance. Maximize the value
                of your investment with tailored billing strategies, and
                seamlessly migrate workloads with expert planning, execution,
                and post-migration support.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col justify-center items-center lg:text-left">
            <div>
              <h2
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] leading-[40px] md:leading-[52px] text-[#12141D] max-w-[656px] " +
                  poppinsfont
                }
              >
                Tools to Enhance your Workflow Efficiency
              </h2>
              <div
                className={
                  " font-[400] text-sm sm:text-base leading-7 text-[#12141D] max-w-[556px] " +
                  dmsansfont
                }
              >
                <p className="py-6 md:py-8">
                  We provide expert G-Suite (Google Workspace) services to help
                  businesses streamline collaboration, improve productivity, and
                  securely manage their digital workspace. As a trusted Google
                  Partner in Nepal, we offer comprehensive solutions to set up,
                  optimize, and support G-Suite.
                </p>
              </div>
              <div>
                <Link href="/g-suite">
                  <div
                    className={
                      "inline-block bg-[#2C77F4] px-8 py-3 font-[500] text-[14.5px] text-base leading-5 text-white rounded-md transform hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get Started
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <Image
              src="/images/optimized/google-partner/tools.png"
              width={522}
              height={400}
              alt="tools"
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessResources;
