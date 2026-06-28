"use client";
import { WhoisContexts } from "@/context/WhoisContext";
import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

function NewHero() {
  const [isMobile, setIsMobile] = useState(false);
  const [domain, setDomain] = useState("");
  const router = useRouter();
  const { setWhois } = useContext(WhoisContexts);
  const [loading, setLoading] = useState(false);

  const handleGetWhoisData = async () => {
    setLoading(true);
    try {
      const data = await fetch(`/api/whois`, {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ domain }),
      });
      if (data.ok) {
        const parsedData = await data.json();

        if (parsedData.error && parsedData.error.error_code !== 10006) {
          setLoading(false);
          return toast.error(parsedData.error.error_message);
        }

        setWhois(parsedData);
        router.push(`/whois-result?domain=${domain}`);
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 780);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full  py-16 px-4">
      <div className="container mx-auto flex flex-col items-center">

        {/* Main Header */}
        <h1 className="text-[40px] md:text-[54px] font-semibold text-[#1F2937] tracking-tight text-center mb-8">
          WHOIS Domain Lookup
        </h1>

        {/* Search Bar Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (domain.trim()) handleGetWhoisData();
          }}
          className="w-full max-w-[640px] flex items-center bg-white pl-4 pr-2 py-2 rounded-full border border-gray-200/80 mb-6"
          style={{ boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.03)" }}
        >
          <Search className="text-gray-400 w-5 h-5 flex-shrink-0" />
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter a domain name"
            aria-label="Domain name input"
            className="w-full py-2 px-3 text-[15px] text-gray-700 placeholder-gray-400 border-none outline-none bg-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#0044BB] hover:bg-[#0033aa] transition-colors p-3 rounded-full text-white flex items-center justify-center w-11 h-11"
          >
            {loading ? (
              <ClipLoader size={16} color="white" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
          </button>
        </form>

        {/* Sub Links */}
        <div className="flex items-center gap-6 text-[15px] font-medium text-[#104594] mb-16">
          <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register" className="hover:underline flex items-center gap-1">
            Buy a domain <span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.22656 6.5599C3.22656 4.71895 4.71895 3.22656 6.5599 3.22656H7.4974C7.95763 3.22656 8.33073 3.59966 8.33073 4.0599C8.33073 4.52014 7.95763 4.89323 7.4974 4.89323H6.5599C5.63942 4.89323 4.89323 5.63942 4.89323 6.5599V13.3575C4.89323 14.278 5.63942 15.0241 6.5599 15.0241H13.4359C14.3563 15.0241 15.1026 14.278 15.1026 13.3575V12.5001C15.1026 12.0399 15.4756 11.6668 15.9359 11.6668C16.3961 11.6668 16.7692 12.0399 16.7692 12.5001V13.3575C16.7692 15.1985 15.2768 16.6908 13.4359 16.6908H6.5599C4.71895 16.6908 3.22656 15.1985 3.22656 13.3575V6.5599Z" fill="#104594" />
              <path d="M15.1015 6.07369L9.96162 11.2136C9.63621 11.539 9.10854 11.539 8.78312 11.2136C8.45771 10.8881 8.45771 10.3605 8.78312 10.0351L13.923 4.89518H11.2474C10.7871 4.89518 10.414 4.52208 10.414 4.06185C10.414 3.60161 10.7871 3.22852 11.2474 3.22852H15.3099C16.1153 3.22852 16.7682 3.88143 16.7682 4.68685V8.74938C16.7682 9.20955 16.3951 9.58272 15.9349 9.58272C15.4746 9.58272 15.1015 9.20955 15.1015 8.74938V6.07369Z" fill="#104594" />
            </svg></span>
          </Link>
          <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer" className="hover:underline flex items-center gap-1">
            Transfer domain<span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.22656 6.5599C3.22656 4.71895 4.71895 3.22656 6.5599 3.22656H7.4974C7.95763 3.22656 8.33073 3.59966 8.33073 4.0599C8.33073 4.52014 7.95763 4.89323 7.4974 4.89323H6.5599C5.63942 4.89323 4.89323 5.63942 4.89323 6.5599V13.3575C4.89323 14.278 5.63942 15.0241 6.5599 15.0241H13.4359C14.3563 15.0241 15.1026 14.278 15.1026 13.3575V12.5001C15.1026 12.0399 15.4756 11.6668 15.9359 11.6668C16.3961 11.6668 16.7692 12.0399 16.7692 12.5001V13.3575C16.7692 15.1985 15.2768 16.6908 13.4359 16.6908H6.5599C4.71895 16.6908 3.22656 15.1985 3.22656 13.3575V6.5599Z" fill="#104594" />
              <path d="M15.1015 6.07369L9.96162 11.2136C9.63621 11.539 9.10854 11.539 8.78312 11.2136C8.45771 10.8881 8.45771 10.3605 8.78312 10.0351L13.923 4.89518H11.2474C10.7871 4.89518 10.414 4.52208 10.414 4.06185C10.414 3.60161 10.7871 3.22852 11.2474 3.22852H15.3099C16.1153 3.22852 16.7682 3.88143 16.7682 4.68685V8.74938C16.7682 9.20955 16.3951 9.58272 15.9349 9.58272C15.4746 9.58272 15.1015 9.20955 15.1015 8.74938V6.07369Z" fill="#104594" />
            </svg></span>
          </Link>
        </div>

        {/* Three-Column Feature Grid (Updated with Custom Graphics) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-4">

          {/* Card 1: Check domain name availability */}
          <div className="flex flex-col text-left">
            {/* Image Container with relative positioning and defined height */}
            <div className="relative w-full min-h-65 rounded-xl overflow-hidden mb-5">
              <Image
                src="/revamp/whois/one.webp"
                alt="Check domain name availability graphic"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 33vw"
                priority
              />
            </div>

            <h3 className="text-[22px] font-bold text-gray-800 mb-2 tracking-tight">
              Check domain name availability
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              A domain name is how people find your site online. It's much easier to remember than a lengthy IP address, so it's vital to register one.
            </p>
          </div>

          {/* Card 2: Find a domain name owner */}
          <div className="flex flex-col text-left">
            {/* Image Container with relative positioning and defined height */}
            <div className="relative w-full min-h-65 rounded-xl overflow-hidden mb-5">
              <Image
                src="/revamp/whois/two.webp" 
                alt="Find a domain name owner graphic"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 33vw"
              />
            </div>

            <h3 className="text-[22px] font-bold text-gray-800 mb-2 tracking-tight">
              Find a domain name owner
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              A domain name is how people find your site online. It's much easier to remember than a lengthy IP address, so it's vital to register one.
            </p>
          </div>

          {/* Card 3: See the domain expiration date */}
          <div className="flex flex-col text-left">
            {/* Image Container with relative positioning and defined height */}
            <div className="relative w-full min-h-65 rounded-xl overflow-hidden mb-5">
              <Image
                src="/revamp/whois/three.webp"
                alt="See the domain expiration date graphic"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 33vw"
              />
            </div>

            <h3 className="text-[22px] font-bold text-gray-800 mb-2 tracking-tight">
              See the domain expiration date
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              A domain name is how people find your site online. It's much easier to remember than a lengthy IP address, so it's vital to register one.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default NewHero;