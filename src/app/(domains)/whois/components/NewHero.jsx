"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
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
    <div className="container my-3">
      <div className="relative">
        <div className="absolute top-2 md:top-10 right-[50%] translate-x-[50%] flex flex-col items-center justify-center gap-5 w-full xl:w-auto max-w-3xl p-5 xl:p-0">
          <h1
            className={cn(
              "text-[22px] sm:text-3xl md:text-4xl text-[#141415] font-[700] max-w-xs md:max-w-sm text-center leading-10 md:leading-[48px]",
              montserratfont
            )}
          >
            WHOIS Lookup By Nest Nepal
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleGetWhoisData();
            }}
            className="w-full flex items-center justify-between bg-white px-2 py-1 rounded-md md:min-w-[450px]"
            style={{
              boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
            }}
          >
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter a domain name"
              aria-label="Domain name input"
              className="w-full py-3 md:py-4 px-3 text-xs md:text-[14.5px] border-none outline-none"
            />
            <div>
              {/* <button
                type="submit"
                aria-busy={loading}
                aria-label="Search domain"
                className={cn(
                  "bg-gradient-to-r from-[#2044ED] to-[#4969FF] text-white px-5 py-2 md:py-3 rounded-md font-[500] text-xs md:text-[14.5px] hover:scale-[1.03] transition-all ease-in-out duration-300",
                  dmsansfont
                )}
              >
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
                  <>{isMobile ? <Search size={20} /> : "Search"}</>
                )}
              </button> */}
              <Button
                type="submit"
                aria-busy={loading}
                aria-label="Search domain"
                className="bg-gradient-to-r from-[#2044ED] to-[#4969FF] text-white "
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
                  <>{isMobile ? <Search size={20} /> : "Search"}</>
                )}
              </Button>
            </div>
          </form>
        </div>
        <div
          className="hidden xl:flex items-center justify-start gap-4 bg-white rounded-md absolute bottom-[35%] left-56 p-4"
          style={{
            boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Image
            src="/images/optimized/whois/globe.svg"
            width={50}
            height={50}
            alt="globe icon"
          />
          <div
            className={cn(
              "flex flex-col items-start justify-center",
              poppinsfont
            )}
          >
            <div className="font-[600]">Global System</div>
            <div className="text-[#A3A3A3] text-xs">
              Search for domain registrations worldwide
            </div>
          </div>
        </div>
        <div
          className="hidden xl:flex items-center justify-start gap-4 bg-white rounded-md absolute bottom-[25%] right-56 p-4"
          style={{
            boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Image
            src="/images/optimized/whois/question.svg"
            width={35}
            height={35}
            alt="question icon"
          />
          <div
            className={cn(
              "flex flex-col items-start justify-center",
              poppinsfont
            )}
          >
            <div className="font-[600]">Which Domain</div>
            <div className="text-[#A3A3A3] text-xs">
              Check domain availability, ownership, and status
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <Image
            src="/images/optimized/whois/hero.png"
            width={2000}
            height={2000}
            alt="hero image"
          />
        </div>
        <div className="block lg:hidden">
          <Image
            src="/images/optimized/whois/heroblank.png"
            width={2000}
            height={2000}
            alt="hero blank"
          />
        </div>
      </div>
    </div>
  );
}

export default NewHero;
