import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";

function Panel() {
  return (
    <>
      <section class="px-4 lg:px-16 pt-16 pb-10">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">cPanel Control Panel</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Panel for Easy Navigation
              </p>

              <p class="mb-8 md:text-xl">
                cPanel offers a wide range of features and tools that cater to
                various aspects of website management, including file
                management, database management, email configuration, and domain
                management.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/web-hosting/cpanel.png"
                alt="Nest Nepal provide cpanel control panel which is one of the very popular control panel and used by millions in the world"
                class="mx-auto"
                loading="lazy"
                width="500px"
              />
            </div>
          </div>
        </div>
      </section>

      <section class="px-4 lg:px-16 py-16">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <img
                src="/images/web-hosting/da.png"
                alt="cpanel control panel"
                class="mx-auto"
                loading="lazy"
                width="500px"
              />
            </div>

            <div>
              <p class="mb-4 text-sm tracking-wider">
                Direct Admin Control Panel
              </p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Modern Panel For Administration
              </p>

              <p class="mb-8 md:text-xl">
                DirectAdmin is a user-friendly web hosting control panel that
                simplifies website and server management, offering features for
                domain, email, file, and database management in an accessible
                interface.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Panel;
