import Link from "next/link";
import React from "react";

function NeedHelp() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#84c0fc]">
      <p class="text-3xl font-semibold mb-12 text-center">
        Need help? Call our award-winning support team
      </p>

      <div class="flex justify-center gap-4 flex-wrap">
        <Link
          href="/contact"
          class="bg-black px-4 py-2 py-3 text-white flex items-center gap-2 rounded"
        >
          Contact us{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-6 h-6"
          >
            <path
              fill-rule="evenodd"
              d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </Link>
        <Link
          href="https://myaccount.nestnepal.com/submitticket.php?step=2&deptid=1"
          class="bg-white px-4 py-2 py-3 text-black rounded"
        >
          Submit ticket
        </Link>
      </div>
    </section>
  );
}

export default NeedHelp;
