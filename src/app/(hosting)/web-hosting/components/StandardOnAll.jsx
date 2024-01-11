import { sourceserifprofont } from "@/components/font/sourceserifpro";
import LeftRight from "@/components/reusables/universal/LeftRight";
import Link from "next/link";

function StandardOnAll() {
  return (
    <>
      <LeftRight
        subtitle={"Easy to manage."}
        title="Everything at One Place
        So Manage"
        des={
          "Web Hosting offers several advantages, including affordability and simplicity in managing your website. It allows multiple websites to share server resources, reducing individual costs and eliminating the need for technical expertise."
        }
        link={"#plans"}
        buttonName={"Get Started"}
        image={"/images/web-hosting/web-lr.jpg"}
        alt={
          "Nest Nepal provides smooth experience to your online business increasing the site speed"
        }
        iconsrc="/images/zoho/rli1.png"
      />
      {/* <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">Standard On All Plans</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Nothing Acts Faster Than Automated Back Up.
              </p>

              <p class="mb-8 md:text-xl">
                Our server takes automatic backup of your cPanel on daily basis
                so that you don't have to worry about loss of data even when
                your website is compromised.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/Nest/3.png"
                alt="Nest Nepal provides the automated backup system so that you don't have to worry about your data anymore even if it get's corrupted or hacked, or you lost it."
                class="mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}

export default StandardOnAll;
