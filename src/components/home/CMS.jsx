import { sourceserifprofont } from "../font/sourceserifpro";

function CMS() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#1D4191] text-white">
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

        <div class="bg-transparent mt-12 grid gap-12 grid-cols-2 lg:grid-cols-4 justify-items-center items-center">
          <img
            loading="lazy"
            src="/images/home/cms1.png"
            alt="Nest Nepal provide the best cPanel control panel"
            className="max-w-[125px] max"
          />
          <img
            loading="lazy"
            src="/images/cms/word.png"
            alt="Nest Nepal provide the litespeed server for faster response time"
            className="max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/gh.png"
            alt="Nest Nepal provides the easy to manage wordpress manager"
            className="max-w-[175px]"
          />
          <img
            loading="lazy"
            src="/images/home/cms4.png"
            alt="Nest Nepal provides the drupal cms services for faster site building"
            className="max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/mag.png"
            alt="Nest Nepal provide the best cPanel control panel"
            className="max-w-[125px] max"
          />
          <img
            loading="lazy"
            src="/images/home/cms2.png"
            alt="Nest Nepal provide the litespeed server for faster response time"
            className="max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/node.png"
            alt="Nest Nepal provides the easy to manage wordpress manager"
            className="max-w-[175px]"
          />
          <img
            loading="lazy"
            src="/images/home/cms3.png"
            alt="Nest Nepal provides the drupal cms services for faster site building"
            className="max-w-[125px]"
          />
        </div>
      </div>
    </section>
  );
}

export default CMS;
