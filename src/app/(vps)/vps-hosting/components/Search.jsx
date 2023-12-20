import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Search = () => {
  return (
    <section class="px-4 lg:px-16 py-20 mb-20 bg-[#1818B3]">
      <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
        <p class="text-[20px] uppercase text-white" id="domains">
          domain names
        </p>

        <div class="flex mt-4 mb-10 gap-8 items-start flex-col md:flex-row md:items-center justify-between">
          <p
            class={
              "font-black text-4xl md:text-6xl text-[#ffffff] leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Every Great Idea Starts with a great name.
          </p>

          <p class="text-lg md:text-right max-w-sm text-[#ffffff]">
            Your domain name is your website address. While .com names are the
            most popular, explore .org, .tech, .co and more.
          </p>
        </div>

        <form
          method="post"
          action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
          class="flex-1 flex gap-2 flex-col sm:flex-row"
        >
          <input
            type="text"
            class="flex-1 bg-gray-100 px-5 py-3 outline-none border-gray-50 border-2"
            placeholder="Search for your next brand"
            name="query"
            required
          />
          <button
            type="submit"
            class="bg-black text-white py-4 px-8 md:px-20 max-w-fit transition ease-in-out duration-300"
          >
            Search domain
          </button>
        </form>
      </div>
    </section>
  );
};

export default Search;
