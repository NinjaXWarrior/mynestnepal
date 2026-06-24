"use client";

import { WhoisContexts } from "@/context/WhoisContext";
import { ArrowRight, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";
import WhoisDetails from "./WhoisDetails";
import WhoisSidebar from "./WhoisSidebar";

const Result = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { whois, setWhois } = useContext(WhoisContexts);

  // searchDomain drives the search input; domain is the currently displayed query param
  const domain = searchParams.get("domain");
  const [searchDomain, setSearchDomain] = useState(domain || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!whois) {
      router.push("/whois");
    }
  }, [whois, router]);

  const handleGetWhoisData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/whois", {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ domain: searchDomain }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.error && data.error.error_code !== 10006) {
          return toast.error(data.error.error_message);
        }
        setWhois(data);
        router.push(`/whois-result?domain=${searchDomain}`);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10  ">
<div className="absolute inset-0 pointer-events-none max-w-screen w-full overflow-hidden">
  <div className="  relative w-full h-full">

      <div className="size-50! bg-[#045DC3] blur-[200px] left-[-5%] absolute top-[5%]" />
      <div className="size-50 bg-[#045DC3] blur-[200px] right-[-5%] absolute top-[5%]" />
</div>
</div>
      <h1 className="text-[40px] md:text-[54px] font-semibold text-[#1F2937] tracking-tight text-center mb-8">
        WHOIS Lookup By Nest Nepal
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (searchDomain.trim()) handleGetWhoisData();
        }}
        className="w-full max-w-160 mx-auto flex items-center bg-white pl-4 pr-2 py-2 rounded-full border border-gray-200/80 mb-10"
        style={{ boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)" }}
      >
        <Search className="text-gray-400 w-5 h-5 shrink-0" />
        <input
          type="text"
          value={searchDomain}
          onChange={(e) => setSearchDomain(e.target.value)}
          placeholder="Type the domain you want"
          aria-label="Domain name input"
          className="w-full py-2 px-3 text-[15px] text-gray-700 placeholder-gray-400 border-none outline-none bg-transparent"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-[#0044BB] hover:bg-[#0033aa] transition-colors p-3 rounded-full text-white flex items-center justify-center w-11 h-11"
        >
          {loading ? <ClipLoader size={16} color="white" /> : <ArrowRight className="w-5 h-5" />}
        </button>
      </form>

      {whois && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 overflow-visible! transform-none">
          {/* Left Column */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
              <h1 className="text-2xl! font-bold">WHOIS lookup</h1>
              {whois.update_date && !whois.error && (
                <div className="text-sm text-[#3B3D4A] mt-2 sm:mt-0">
                  Updated on: {new Date(whois.update_date).toLocaleString("en-US")}
                </div>
              )}
            </div>

            {whois.error ? (
              <div className="border-[#DEDEE2] border rounded-2xl p-6 mb-8  bg-white">
                <h2 className="text-lg font-bold mb-3 text-gray-900">
                  We couldn&apos;t get WHOIS data right now
                </h2>
                <p className="text-[15px] text-gray-600">
                  We&apos;re having trouble reaching the WHOIS database. Try again in a few moments or check another domain.
                </p>
              </div>
            ) : (
              <WhoisDetails whois={whois} domain={domain} />
            )}
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 lg:sticky! h-fit lg:top-10">
            <WhoisSidebar domain={domain} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
