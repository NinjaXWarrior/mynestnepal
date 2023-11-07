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
            alt="nest nepal provide cpanel control panel for easy administration"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b68f71a0-6236-43c8-cde8-f0511146a500/public"
            alt="nest nepal has litespeed server technology that will always provide the best speed for your site"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5ac8ea0b-eea9-40ed-bf95-97a457e2b500/public"
            alt="nest nepal has the most easy wordpress manager for overall management"
            loading="lazy"
          />
        </div>

        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/69f2bd54-59e7-47dd-f3f1-7536f971f500/public"
            alt="drupal is one of the best cms just like wordpress and can be easily used inside nest nepal cPanel"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ce218c1a-4742-4c65-4e2e-1b0856fbdf00/public"
            alt="mysql is the best database system and has the seamless experience with nest nepal service"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/20e8f2d6-0515-47f8-7bd7-e0ab2e370500/public"
            alt="joomla is used by millions of users around the world, and the joomla service inside the nest nepal administrative panel has the most easy and effective experience"
            loading="lazy"
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a41fcef9-aaa1-4578-9a5e-0d3514576e00/public"
            alt="postgresql is another best database system, and they can be easily managed inside the nest nepal service."
          />
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/476bac98-7f5a-41b5-bce1-d40796a90c00/public"
            alt="python/django developer can easily deploy python/flask/django based web services with nest nepal"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default CMS;
