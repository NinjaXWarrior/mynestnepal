import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfTomcat() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <h2
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Tomcat Hosting Consists of
        </h2>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b1.png"
              alt="easy upgrade plan"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Tomcat Version Support
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Nest Nepal ensures compatibility with the latest Tomcat versions
              for optimal performance and security.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b2.png"
              alt="24/7 network security"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Dedicated Tomcat Environment
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Each account receives a dedicated Tomcat environment for secure
              and efficient application execution.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b3.png"
              alt="lightspeed network server"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Servlet and JSP Support
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Seamlessly deploy servlets and JavaServer Pages (JSP) with full
              support and functionality.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b4.png"
              alt="free ssl certificate"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Scalability and Flexibility
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Scale your applications effortlessly and customize your hosting
              environment according to your needs.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b5.png"
              alt="daily backups"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Resource Management
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Access intuitive tools for managing resources effectively,
              optimizing performance, and monitoring usage.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/python/b6.png"
              alt="resources"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              24/7 Expert Support
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Our experienced team provides round-the-clock assistance for any
              Tomcat-related inquiries or issues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfTomcat;
