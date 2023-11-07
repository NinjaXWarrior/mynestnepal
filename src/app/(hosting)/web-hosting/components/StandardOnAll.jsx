import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";

function StandardOnAll() {
  return (
    <section class="px-4 lg:px-16 py-20">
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
              Our server takes automatic backup of your cPanel on daily basis so
              that you don't have to worry about loss of data even when your
              website is compromised.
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
    </section>
  );
}

export default StandardOnAll;
