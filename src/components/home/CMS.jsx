import { sourceserifprofont } from "../font/sourceserifpro";

function CMS() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#3166C2] text-white">
      <div class="container mx-auto md:4/4">
        <p
          class={
            "md:text-center font-black text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Your Best Web-Hosting CMS is just One Click away from you.
        </p>

        <p class="md:text-center md:text-xl mt-5 mb-8 font-medium">
          Our 1-click app install makes it easy to build your site with the app
          you love. Need a CMS? Joomla and Drupal are yours for a click. You
          have 125+ apps available with cPanel/Linux hosting.
        </p>

        <div class="bg-white p-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 justify-items-center items-center">
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9fde12dc-ecc8-4716-f096-68c54c953200/public"
            alt="Nest Nepal provide the best cPanel control panel"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b68f71a0-6236-43c8-cde8-f0511146a500/public"
            alt="Nest Nepal provide the litespeed server for faster response time"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5ac8ea0b-eea9-40ed-bf95-97a457e2b500/public"
            alt="Nest Nepal provides the easy to manage wordpress manager"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/69f2bd54-59e7-47dd-f3f1-7536f971f500/public"
            alt="Nest Nepal provides the drupal cms services for faster site building"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ce218c1a-4742-4c65-4e2e-1b0856fbdf00/public"
            alt="Nest Nepal provide the mysql database"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/20e8f2d6-0515-47f8-7bd7-e0ab2e370500/public"
            alt="Nest Nepal bring the joomla services with easy to access and manage interface"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a41fcef9-aaa1-4578-9a5e-0d3514576e00/public"
            alt="It's easy to scale with nest nepal postgresql database services"
          />
          <img
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/476bac98-7f5a-41b5-bce1-d40796a90c00/public"
            alt="python or django based web services can be easily deployed with Nest Nepal hosting services"
          />
        </div>
      </div>
    </section>
  );
}

export default CMS;
