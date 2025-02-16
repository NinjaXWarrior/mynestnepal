"use client";

import React from "react";
// import { XMLParser } from "fast-xml-parser";
import { useEffect } from "react";
import { dmsansfont } from "../font/dmsans";
import Image from "next/image";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";

const RecentBlogs = ({ hiddenTitle }) => {
  // const [blogItems, setBlogItems] = React.useState(null);

  // const parser = new XMLParser();

  // useEffect(() => {
  //   fetchXMLData();
  // }, []);

  // const fetchXMLData = async () => {
  //   try {
  //     const xmlData = await fetch("https://nestnepal.com/blog/feed/", {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/xml",
  //       },
  //     });

  //     const data = await xmlData.text();

  //     const jsonData = parser.parse(data);

  //     if (jsonData && jsonData.rss.channel.item) {
  //       console.log(jsonData.rss.channel.item);
  //       setBlogItems(jsonData.rss.channel.item);
  //     }
  //   } catch (error) {
  //     setBlogItems(null);
  //   }
  // };

  return (
    // <div className="container my-16 flex items-center justify-center flex-col">
    //   {!hiddenTitle && (
    //     <div className={`${dmsansfont} font-[700] text-[32px] text-[#242424]`}>
    //       Helpful Resources
    //     </div>
    //   )}

    //   <div className={`grid grid-cols-1 md:grid-cols-3 md:max-w-[90%] gap-6 w-full mt-0 ${!hiddenTitle && "mt-10"}`}>
    //     {blogItems &&
    //       blogItems.slice(0, 3).map((item, index) => (
    //         <div key={index} className="border rounded-md">
    //           <div className="w-full relative min-h-[250px] max-h-[250px] rounded-md overflow-hidden">
    //             <Image
    //               src="/images/home/bp1.png"
    //               alt="blog1"
    //               fill
    //               objectFit="cover"
    //               objectPosition="left"
    //             />
    //           </div>
    //           <div className="p-5">
    //             <div
    //               className={`${poppinsfont} font-[500] text-[18px] text-[#393939] line-clamp-2`}
    //             >
    //               {item.title}
    //             </div>
    //             <div
    //               className={`mt-3 ${poppinsfont} font-[400] text-[14.5px] text-[#707070] line-clamp-2`}
    //             >
    //               {item.description}
    //             </div>
    //             <Link href={item.link}>
    //               <div
    //                 className={`bg-[#111111] w-fit text-white mt-6 px-4 py-2.5 ${poppinsfont} text-[14px] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out`}
    //               >
    //                 Read Full Blog
    //               </div>
    //             </Link>
    //           </div>
    //         </div>
    //       ))}
    //   </div>
    // </div>
    <></>
  );
};

export default RecentBlogs;
