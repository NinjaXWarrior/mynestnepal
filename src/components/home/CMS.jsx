import Image from "next/image";
import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";

function CMS() {
  return (
    <div className="w-full">
      <div className="container mt-10 mb-14 flex items-center justify-center w-full flex-col">
        <h2
          className={
            "font-[700] text-[#393939] text-[36px] text-center " +
            sourceserifprofont
          }
        >
          Your Best Web-Hosting CMS is just{" "}
          <span className="gradient-text text-primaryBlue">One Click</span> away from you.
        </h2>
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
            <Image
              src="/images/home/cms1.png"
              alt="Drupal logo"
              width={100}
              height={100}
            />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image
              src="/images/cms/word.png"
              alt="Wordpress hosting"
              width={90}
              height={90}
            />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image
              src="/images/home/cms4.png"
              alt="Joomla logo"
              width={80}
              height={80}
            />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image
              src="/images/cms/mag.png"
              alt="Magento logo"
              width={80}
              height={80}
            />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image
              src="/images/home/cms2.png"
              alt="Python django hosting"
              width={90}
              height={90}
            />
          </div>
          <div
            className="p-5 rounded-[16px] h-[140px] flex items-center justify-center"
            style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
          >
            <Image
              src="/images/cms/node.png"
              alt="node js hosting"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CMS;
