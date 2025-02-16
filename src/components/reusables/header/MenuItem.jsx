// import Link from "next/link";

// function MenuItem({ href, menuName, menuDesc, handleClick, children }) {
//   return (
//     <Link href={href} onClick={handleClick}>
//       <button
//         type="button"
//         class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
//       >
//         <div
//           type="button"
//           class="mr-4 pt-1 inline-flex items-center rounded-lg text-sm font-medium text-white"
//         >
//           {children}
//         </div>
//         <div className="flex flex-col items-start justify-start gap-[2px]">
//           <div class="text-left">{menuName}</div>
//           <div class="text-left text-[12px] text-gray-500">{menuDesc}</div>
//         </div>
//       </button>
//     </Link>
//   );
// }

// export default MenuItem;

import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

const NavItem = ({ href, menuName, menuDesc, handleClick, children }) => {
  return (
    <Link href={href} onClick={handleClick}>
      <button
        type="button"
        class={
          "mr-2 inline-flex w-[90%] h-fit items-start rounded-xl p-3 text-center hover:bg-[rgba(242,245,255,0.5)] border border-transparent hover:border-[#BECAFF] " +
          poppinsfont
        }
      >
        <div
          type="button"
          class="mr-4 inline-flex items-center rounded-lg text-sm font-medium text-white"
        >
          <div className="bg-[#ECF0FE] size-12 flex items-center justify-center rounded-lg">
            {children}
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-[2px]">
          <div class="text-left">{menuName}</div>
          <div class="text-left text-[12px] text-gray-500 font-[400]">
            {menuDesc}
          </div>
        </div>
      </button>
    </Link>
  );
};

export default NavItem;
