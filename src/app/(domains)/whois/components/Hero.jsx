"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { WhoisContexts } from "@/context/WhoisContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";

function Hero() {
  const [domain, setDomain] = React.useState("");
  const router = useRouter();
  const { setWhois } = React.useContext(WhoisContexts);
  const [loading, setLoading] = React.useState(false);

  const handleGetWhoisData = async () => {
    setLoading(true);
    const data = await fetch(`/api/whois`, {
      method: "POST",
      credentials: "include",
      body: JSON.stringify({
        domain: domain,
      }),
    });
    if (data.ok) {
      const parsedData = await data.json();

      if (parsedData.error && parsedData.error.error_code != 10006) {
        setLoading(false);
        return toast.error(parsedData.error.error_message);
      }

      setWhois(parsedData);
      router.push(`/whois-result?domain=${domain}`);
      setLoading(false);
    }
  };

  return (
    <>
      <section class="px-4 lg:px-16 pt-20 pb-28 bg-gradient-to-r from-primaryBlue to-primaryBlue text-white text-center relative">
        <Image
          src="/images/domains/hi1.png"
          alt="hero"
          width={100}
          height={100}
          className="absolute hidden md:block left-20 top-20"
        />
        <Image
          src="/images/domains/hi2.png"
          alt="hero"
          width={75}
          height={75}
          className="absolute hidden md:block right-20 top-20"
        />
        <Image
          src="/images/domains/hi3.png"
          alt="hero"
          width={75}
          height={75}
          className="absolute hidden md:block left-40 bottom-20"
        />
        <Image
          src="/images/domains/hi4.png"
          alt="hero"
          width={75}
          height={75}
          className="absolute hidden md:block right-40 bottom-20 opacity-20"
        />
        <div class="container mx-auto flex flex-col items-center w-full">
          <p class={"uppercase font-[400] " + poppinsfont}>
            Find who owns the Domain Name.
          </p>

          <p
            class={
              "font-bold text-4xl md:text-6xl my-8 capitalize " +
              sourceserifprofont
            }
          >
            WHOIS Lookup by Nest Nepal
          </p>

          <form
            class="flex flex-col sm:flex-row gap-2 items-center sm:items-stretch relative max-w-[1100px] w-full"
            onSubmit={(e) => {
              e.preventDefault();
              handleGetWhoisData();
            }}
          >
            <input
              type="text"
              placeholder="Enter a domain name e.g. nestnepal.com"
              class="w-full px-4 py-3 outline-none border-gray-50 border-2 text-black rounded-full"
              required
              onChange={(e) => setDomain(e.target.value)}
            />
            <button class="bg-black py-3 px-4 text-sm md:text-md md:px-20 min-w-max hover:bg-[#00838c] transition ease-in-out duration-300 disabled:cursor-not-allowed flex items-center justify-center absolute right-[4px] rounded-full bottom-[4px]">
              {loading ? (
                <div className="flex items-center justify-center">
                  Loading{" "}
                  <ClipLoader size={20} color="white" className="ms-3" />
                </div>
              ) : (
                "Check WHOIS"
              )}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Hero;
