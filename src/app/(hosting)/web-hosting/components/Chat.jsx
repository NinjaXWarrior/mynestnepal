import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";

export default function saleschat() {
  return (
    <div className="my-12 bg-[#F5F8FF] ">
      <div
        className={
          "grid lg:grid-cols-3 sm:grid-cols-2  py-10 justify-center items-center md:max-w-screen-lg md:mx-auto gap-16 font-dmsans container " +
          dmsansfont
        }
      >
        <div className=" border-b-2 md:border-b-0 md:border-r-2">
          <Image
            width={46}
            height={46}
            src="/images/cloud-hosting/azure/chat.png"
            alt="f"
          />
          <h1 className="font-bold text-lg font-dmsans text-[#393939] py-2">
            Sales Chat
          </h1>
          <p className="text-sm text-[#393939]">Instant response</p>
        </div>
        <div className="   border-b-2 md:border-b-0 md:border-r-2">
          <Image
            width={46}
            height={46}
            src="/images/cloud-hosting/azure/email.png"
            alt="f"
          />
          <h1 className="font-bold text-lg text-[#393939] py-2 ">Email</h1>
          <p className="text-sm font-dmsans text-[#393939]">
            sales@nestnepal.com
          </p>
        </div>
        <div>
          <Image
            width={46}
            height={46}
            src="/images/cloud-hosting/azure/buld.png"
            alt="f"
          />
          <h1 className="font-bold font-dmsans max-w-sm text-[#393939] text-lg py-2">
            Click here for a custom solution
          </h1>
        </div>
      </div>
    </div>
  );
}
