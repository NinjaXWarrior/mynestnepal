import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function AllConsistOf() {
  return (
    <section class="px-4 lg:px-16 pt-5 mt-20 pb-20 bg-[#ffffff] text-black">
      <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
        <div>
          <p
            class={
              "font-black text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
            id="features"
          >
            All eCommerce Hosting Plans Consists of
          </p>
        </div>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Scalability
            </h2>
            <p class="leading-relaxed my-5">
              Get Started with what you actually need and upgrade when you need
              more power and resources. We offer an easy Upgrade option to any
              of our plans. It's just a click away.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              1-click install of over 150 free apps
            </h2>
            <p class="leading-relaxed my-5">
              Get access to over 150 free apps to create CMS sites (WordPress,
              Joomla), forums and blogs through Softaculous.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              24/7 network security
            </h2>
            <p class="leading-relaxed my-5">
              Get peace of mind, knowing network security and DDoS protection is
              monitored around the clock.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Litespeed Web Server
            </h2>
            <p class="leading-relaxed my-5">
              The Industry Standard, leading high-performance, high-scalability
              web server from LiteSpeed technologies.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Free SSL Certificate
            </h2>
            <p class="leading-relaxed my-5">
              Powered by Let's Encrypt, each SSL Certificate provided helps
              secure the connection between your websites and your visitors.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Daily Automated Backups
            </h2>
            <p class="leading-relaxed my-5">
              We do take Regular Backups of your cPanel account. Ever messed up
              your site ? Generate a Support ticket and get a Link to Download
              your Backup file.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AllConsistOf;
