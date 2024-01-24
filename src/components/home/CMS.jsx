import Image from "next/image";
import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";

function CMS() {
  return (
    // <section class="px-4 lg:px-16 py-20 bg-[#1818B3] text-white">
    //   <div class="container flex flex-col mx-auto items-center justify-center">
    //     <p
    //       class={
    //         "md:text-center font-black text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
    //         sourceserifprofont
    //       }
    //     >
    //       Your Best Web-Hosting CMS is just One Click away from you.
    //     </p>

    //     <p class="md:text-center text-lg mt-5 mb-8 font-medium max-w-[850px]">
    //       Our 1-click app install makes it easy to build your site with the app
    //       you love. Need a CMS? Joomla and Drupal are yours for a click. You
    //       have 125+ apps available with cPanel/Linux hosting.
    //     </p>

    //     <div class="bg-transparent mt-12 grid gap-12 grid-cols-2 lg:grid-cols-4 justify-items-center items-center w-full">
    //       <img
    //         loading="lazy"
    //         src="/images/home/cms1.png"
    //         alt="Nest Nepal provide the best drupal control panel"
    //         className="max-w-[100px] md:max-w-[125px] max"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/cms/word.png"
    //         alt="Nest Nepal provide the wordpress for easy website building"
    //         className="max-w-[100px] md:max-w-[125px]"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/cms/gh.png"
    //         alt="neest nepal provides best ghost cms for easy website building"
    //         className="max-w-[150px] md:max-w-[175px]"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/home/cms4.png"
    //         alt="Nest Nepal provides the drupal cms services for faster site building"
    //         className="max-w-[100px] md:max-w-[125px]"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/cms/mag.png"
    //         alt="Nest Nepal provide the best cPanel control panel"
    //         className="max-w-[100px] md:max-w-[125px] max"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/home/cms2.png"
    //         alt="Nest Nepal provides django cms for easy website building"
    //         className="max-w-[100px] md:max-w-[125px]"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/cms/node.png"
    //         alt="Nest Nepal provides nodejs cms for easy website building"
    //         className="max-w-[150px] md:max-w-[175px]"
    //       />
    //       <img
    //         loading="lazy"
    //         src="/images/home/cms3.png"
    //         alt="Nest Nepal provides postgre cms for easy website building"
    //         className="max-w-[100px] md:max-w-[125px]"
    //       />
    //     </div>
    //   </div>
    // </section>
    <div className="w-full">
      <div className="container mt-10 mb-14 flex items-center justify-center w-full flex-col">
        <div
          className={
            "font-[700] text-[#393939] text-[36px] text-center " +
            sourceserifprofont
          }
        >
          Your Best Web-Hosting CMS is just{" "}
          <u className="text-[#1818B3]">One Click</u> away from you.
        </div>
        <div
          className={
            "font-[500] text-[#424B57] text-center mt-2 " + poppinsfont
          }
        >
          Our 1-click app install makes it easy to build your site with the app
          you love.
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 mt-10 items-center justify-center">
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/home/cms1.png" width={100} height={100} />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/cms/word.png" width={90} height={90} />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/home/cms4.png" width={80} height={80} />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/cms/mag.png" width={80} height={80} />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/home/cms2.png" width={90} height={90} />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/cms/node.png" width={100} height={100} />
          </div>
          {/* <div
            className="p-5 rounded-[16px]"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image src="/images/home/cms4.png" width={100} height={100} />
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default CMS;
