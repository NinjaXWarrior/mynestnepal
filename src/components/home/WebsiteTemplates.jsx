import Link from "next/link";
import { sourceserifprofont } from "../font/sourceserifpro";

function WebsiteTemplates() {
  return (
    <section class="px-4 lg:px-16  md:text-center mb-20">
      <div class="container mx-auto md:4/4">
        <p
          class={
            "font-black text-4xl md:text-6xl text-[#1D2A3B] leading-[42px] md:leading-[72px] my-10 " +
            sourceserifprofont
          }
        >
          Awesome website templates for your new awesome website
        </p>

        <p class="md:text-xl text-[#1D2A3B]">
          Build your professional website using <br />
          easy to use editor and publish static web pages.
        </p>

        <Link href="#plans">
          <button
            type="button"
            class="my-4 mb-8 md:my-16 px-8 md:px-16 py-4 border-2 text-black border-black hover:rounded capitalize mx-auto text-lg font-medium transition ease-in duration-200 hover:scale-110"
          >
            get started
          </button>
        </Link>

        <img
          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/390bb7e2-31b9-4a7e-e8a3-1f27415a6200/public"
          alt="build websites easily with nest nepal pre built web templates"
          loading="lazy"
          class="mx-auto"
        />
      </div>
    </section>
  );
}

export default WebsiteTemplates;
