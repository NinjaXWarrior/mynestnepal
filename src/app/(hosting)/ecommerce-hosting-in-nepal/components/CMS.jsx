import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function CMS() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#3166C2] text-[#ffffff]">
      <div class="container flex flex-wrap md:4/4 mx-auto">
        <div>
          <p
            class={
              "md:text-center font-black text-[#ffffff] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Your Best Web-Hosting CMS is just One Click away from you.
          </p>
        </div>
        <div>
          <p class="md:text-center md:text-xl mt-5 mb-8 font-medium">
            Our 1-click app install makes it easy to build your site with the
            app you love. Need a CMS? Joomla and Drupal are yours for a click.
            You have 125+ apps available with cPanel/Linux hosting.
          </p>
        </div>
      </div>

      <div class="bg-white p-8 flex flex-wrap md:4/4 mx-auto container justify-between items-center">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9fde12dc-ecc8-4716-f096-68c54c953200/public"
            alt="get cpanel control panel with nest nepal hosting"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b68f71a0-6236-43c8-cde8-f0511146a500/public"
            alt="never experience downtime with nest nepal litespeed server technology"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5ac8ea0b-eea9-40ed-bf95-97a457e2b500/public"
            alt="easy to use wordpress manager in one place is provided by nest nepal"
            loading="lazy"
          />
        </div>

        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/69f2bd54-59e7-47dd-f3f1-7536f971f500/public"
            alt="get easy access drupal and easily build your online website"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ce218c1a-4742-4c65-4e2e-1b0856fbdf00/public"
            alt="use nest nepal mysql to host your database that comes along with any hosting plans you buy"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/20e8f2d6-0515-47f8-7bd7-e0ab2e370500/public"
            alt="use nest nepal service and easily get access to joomla"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a41fcef9-aaa1-4578-9a5e-0d3514576e00/public"
            alt="get postgresql database with nest nepal hosting "
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/476bac98-7f5a-41b5-bce1-d40796a90c00/public"
            alt="best hosting provider for python/django developer"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default CMS;
