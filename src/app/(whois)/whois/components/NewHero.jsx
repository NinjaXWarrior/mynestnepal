"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { WhoisContexts } from "@/context/WhoisContext";
import { Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";

function hero() {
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
    <div className="container my-14">
      <div className="bg-[url('/images/whois/backing.png')] bg-cover relative rounded-md bg-center overflow-hidden">
        <div className="grid grid-cols-1 xl:grid-cols-2 h-full">
          <div className="items-end h-full w-full hidden xl:flex pt-32">
            <Image
              width={732}
              height={570}
              alt="this is hero"
              src="/images/whois/whoiswho.png"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center h-full w-full text-white gap-4 py-10 px-10">
            <h1
              className={
                " font-[700] text-4xl lg:text-5xl leading-[45px] xl:text-left max-w-lg " +
                montserratfont
              }
            >
              WHOIS Lookup By Nest Nepal
            </h1>
            <p
              className={
                "text-lg font-[400] leading-7 max-w-lg mt-2 " + dmsansfont
              }
            >
              Easily check domain ownership, registration details, and more with
              Nest Nepal’s WHOIS Lookup. Get all the details you need in one
              place, without any hassles.
            </p>
          </div>
        </div>
      </div>

      <div>
        <div
          style={{
            boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
          }}
          className="bg-white xl:px-6 py-6 rounded-lg xl:w-5/6 mx-auto relative top-0 xl:top-[-60px]"
        >
          <div className="flex px-4 py-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGetWhoisData();
              }}
              className={
                "px-4 rounded-lg py-2 flex justify-between border w-full outline-none " +
                dmsansfont
              }
            >
              <input
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                type="text"
                placeholder="Enter your domain name here..."
                className="outline-none w-full"
              />
            </form>
            <div className="ml-4">
              <button
                type="button"
                className={
                  "bg-black text-white px-4 md:px-14 py-4 rounded-lg font-[600] text-base leading-4 whitespace-nowrap " +
                  dmsansfont
                }
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    {isMobile ? (
                      <>
                        <ClipLoader size={20} color="white" />
                      </>
                    ) : (
                      <>
                        Loading{" "}
                        <ClipLoader size={16} color="white" className="ms-3" />
                      </>
                    )}
                  </div>
                ) : (
                  <>{isMobile ? <Search size={20} /> : "Search"}</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default hero;
