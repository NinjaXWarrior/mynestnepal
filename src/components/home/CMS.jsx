import { sourceserifprofont } from "../font/sourceserifpro";

function CMS() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#1D4191] text-white">
      <div class="container flex flex-col mx-auto items-center justify-center">
        <p
          class={
            "md:text-center font-black text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Your Best Web-Hosting CMS is just One Click away from you.
        </p>

        <p class="md:text-center text-lg mt-5 mb-8 font-medium max-w-[850px]">
          Our 1-click app install makes it easy to build your site with the app
          you love. Need a CMS? Joomla and Drupal are yours for a click. You
          have 125+ apps available with cPanel/Linux hosting.
        </p>

        <div class="bg-transparent mt-12 grid gap-12 grid-cols-2 lg:grid-cols-4 justify-items-center items-center w-full">
          <img
            loading="lazy"
            src="/images/home/cms1.png"
            alt="Nest Nepal provide the best drupal control panel"
            className="max-w-[100px] md:max-w-[125px] max"
          />
          <img
            loading="lazy"
            src="/images/cms/word.png"
            alt="Nest Nepal provide the wordpress for easy website building"
            className="max-w-[100px] md:max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/gh.png"
            alt="neest nepal provides best ghost cms for easy website building"
            className="max-w-[150px] md:max-w-[175px]"
          />
          <img
            loading="lazy"
            src="/images/home/cms4.png"
            alt="Nest Nepal provides the drupal cms services for faster site building"
            className="max-w-[100px] md:max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/mag.png"
            alt="Nest Nepal provide the best cPanel control panel"
            className="max-w-[100px] md:max-w-[125px] max"
          />
          <img
            loading="lazy"
            src="/images/home/cms2.png"
            alt="Nest Nepal provides django cms for easy website building"
            className="max-w-[100px] md:max-w-[125px]"
          />
          <img
            loading="lazy"
            src="/images/cms/node.png"
            alt="Nest Nepal provides nodejs cms for easy website building"
            className="max-w-[150px] md:max-w-[175px]"
          />
          <img
            loading="lazy"
            src="/images/home/cms3.png"
            alt="Nest Nepal provides postgre cms for easy website building"
            className="max-w-[100px] md:max-w-[125px]"
          />
        </div>
      </div>
    </section>
  );
}

export default CMS;
