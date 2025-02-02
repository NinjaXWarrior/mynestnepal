import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function NestStandard() {
  return (
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-gradient-to-r from-[#FAFDFF] to-[#F5F5FF] pl-16">
        
    
        <div className="flex flex-col justify-center">
          <p className={"text-sm pb-3 font-bold leading-5 tracking-wider text-[#393939] " + poppinsfont}>
            Your trusted hosting partner
          </p>

          <p className={"text-[63px] font-semibold leading-[63px] tracking-wider max-w-[500px] pb-3 " + montserratfont}>
            The{" "}<span className="text-[#1818B3]">Nest</span> Standard
          </p>

          <p className={"font-dmsans text-sm font-bold leading-5 tracking-wider " + poppinsfont}>
            Scale the summit of hosting excellence.
          </p>

          <div className="my-6">
            <button className={"bg-black text-white px-6 py-3 font-medium leading-5 tracking-wider rounded-sm hover:scale-[1.03] transition-all duration-300 ease-in-out " + poppinsfont}>
              Contact Now
            </button>
          </div>
        </div>

        
        <div className={"flex flex-col justify-center py-10 text-sm leading-5 tracking-wider pr-6 divide-y-2 max-w-[500px] " + dmsansfont}>
          
         
          {[
            { src: "man.svg", text: "Automatic Data Protection - Advanced security and regular backups keep your data safe." },
            { src: "time.svg", text: "Blazing fast performance - Optimized server ensures fast load times, enhancing customer experience." },
            { src: "nine.svg", text: "Optimized for High Traffic - Handle spikes in traffic effortlessly without compromising performance." },
            { src: "man.svg", text: "Fast and Reliable Support - Get quick assistance from our expert team whenever you need it." },
          ].map((item, index) => (
            <div key={index} className={"py-4 flex items-center space-x-2 text-sm leading-5 tracking-wider text-[#393939] "+ dmsansfont}>
              <Image src={`/images/web-hosting/${item.src}`} alt="icon" width={14} height={14} className="mr-2" />
              <p>{item.text}</p>
            </div>
          ))}
          
        </div>
      </div>
    </div>
  );
}

export default NestStandard;
