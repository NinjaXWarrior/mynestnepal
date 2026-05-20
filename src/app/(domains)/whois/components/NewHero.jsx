"use client";
import Button from "@/components/reusables/Button";
import { WhoisContexts } from "@/context/WhoisContext";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";

function NewHero() {
  const [isMobile, setIsMobile] = useState(false);
  const [domain, setDomain] = useState("");
  const router = useRouter();
  const { setWhois } = useContext(WhoisContexts);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 780) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative  container mx-auto ">
      <div className="relative  flex flex-col items-center justify-center gap-5 w-full  rounded-none md:rounded-3xl pb-8 md:pb-0 pt-8 px-5 md:px-0 ">
        <Image
          src="/images/optimized/whois/whois_cover.png"
          className=" md:rounded-2xl"
          fill
          alt="whois"
        />
        <div className=" relative z-2 space-y-8 ">
          <div className="space-y-2.5 mb-7.5">
            <p
              className={cn(
                "text-[14px] text-white bg-white/10 rounded-full px-3 py-1 font-medium w-fit md:mx-auto leading-6",
              )}
            >
              WHOIS Lookup By Nest Nepal
            </p>
            <h2 className="font-bold text-white text-[36px] md:text-[50px] leading-[110%]  tracking-[-3%] text-left md:text-center">
              WHOIS Lookup By Nest Nepal
            </h2>
            <p className=" paragraph text-white text-left md:text-center">
              Discover Your Domain's Details with Nest Nepal's Whois Lookup!
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleGetWhoisData();
            }}
            className="w-full pt-8 md:max-w-[600px] mx-auto flex items-center justify-between bg-white pl-3 pr-2 py-1 md:py-0.5  rounded-full  md:min-w-[420px]"
            style={{
              boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
            }}
          >
            <Search className="text-gray-500" />

            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter a domain name"
              aria-label="Domain name input"
              className="w-full py-3 md:py-3.5 px-3 md:px-3.4 text-xs md:text-[14.5px] border-none outline-none rounded-full"
            />
            <div>
              <Button
                type="submit"
                aria-busy={loading}
                aria-label="Search domain"
                className="bg-linear-to-r from-[#2044ED] to-[#4969FF]  text-white rounded-full!"
                size="lg"
              >
                {" "}
                {loading ? (
                  <div className="flex items-center justify-center">
                    {isMobile ? (
                      <>
                        <ClipLoader size={20} color="white" />
                      </>
                    ) : (
                      <>
                        <ClipLoader size={16} color="white" />
                      </>
                    )}
                  </div>
                ) : (
                  <>{"Search"}</>
                )}
              </Button>
            </div>
          </form>
        </div>

        <div className=" relative mt-12 md:mt-16 ">
          <Image
            src="/images/optimized/whois/whois.png"
            className=" h-auto w-[370px] md:w-[600px] lg:w-[1167px] hidden md:block"
            height={384}
            width={674}
            alt="whois"
          />
          <Image
            src="/images/optimized/whois/mobile_desktop.png"
            className=" h-auto w-[300px] block md:hidden"
            height={384}
            width={300}
            alt="whois"
          />
        </div>
      </div>
    </div>
  );
}

export default NewHero;
