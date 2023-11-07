import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function PoweredByTomcat() {
  return (
    <section class="py-20 container mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/255343ee-62a5-41fa-d2bf-c772bf988400/public"
            alt="nodejs application powered by cloud"
            class="mx-auto"
            loading="lazy"
          />
        </div>

        <div>
          <p
            class={
              "font-black text-[#1D2A3B] text-4xl md:text-6xl my-10 leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Easy to Manage
          </p>

          <p class="leading-relaxed mt-10 font-light">
            Effortlessly manage your website with our user-friendly hosting
            solutions. Our intuitive control panel makes it easy to handle all
            aspects of your hosting, from managing domains and email accounts to
            file transfers and database management. Simplify your website
            management and focus on what matters most to your business.
          </p>

          <p class="mt-10">
            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Tomcat Hosting Now
              </button>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default PoweredByTomcat;
