"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

function Hero() {
  const [domain, setDomain] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [whoisData, setWhoisData] = React.useState(null);

  const getData = async () => {
    setWhoisData(null);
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
      setWhoisData(parsedData);
      setLoading(false);
    }
  };

  // ok https://icann.org/epp#ok
  // clientTransferProhibited https://icann.org/epp#clientTransferProhibited

  return (
    <>
      {" "}
      <section class="px-4 lg:px-16 py-28 bg-gradient-to-r from-[#2441A4] to-[#2441A4] text-white text-center">
        <div class="container mx-auto">
          <p class="uppercase font-medium">whois lookup</p>

          <p
            class={
              "font-black text-4xl md:text-6xl my-8 capitalize " +
              sourceserifprofont
            }
          >
            Find who owns the Domain Name
          </p>

          <div class="flex flex-col sm:flex-row gap-2 items-center sm:items-stretch">
            <input
              type="text"
              placeholder="Enter a domain name e.g. nestnepal.com"
              class="w-full px-4 py-3 outline-none border-gray-50 border-2 text-black"
              required
              onChange={(e) => setDomain(e.target.value)}
            />
            <button
              onClick={() => getData()}
              type="submit"
              class="bg-black py-3 px-8 md:px-20 min-w-max hover:bg-[#00838c] transition ease-in-out duration-300 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <ClipLoader color="#ffffff" size={22} />
              ) : (
                "Check WHOIS"
              )}
            </button>
          </div>
        </div>
      </section>
      <div className="container py-10">
        {!whoisData && (
          <>
            <div className="font-[700] text-[20px]">
              Please search for a domain.
            </div>
            <div className="mt-2">
              {loading && <div>Loading details...</div>}
            </div>
          </>
        )}
        {whoisData && (
          <div>
            {whoisData.error ? (
              <div className="">{whoisData.error.error_message}</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1 overflow-hidden">
                  <div className="font-[700] text-[20px] mb-2">
                    Domain Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Domain:</div>
                    {whoisData.domain}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">ID:</div>
                    {whoisData.domain_id}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Status:</div>
                    <div>{whoisData.status}</div>
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Lock Status:</div>
                    <div className="truncate">
                      {whoisData.status.includes("ok") ? (
                        <>Unlocked</>
                      ) : (
                        <>Locked</>
                      )}
                    </div>
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Created Date:</div>
                    {whoisData.create_date}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Updated Date:</div>
                    {whoisData.update_date}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Expiry Date:</div>
                    {whoisData.expire_date}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Age:</div>
                    {whoisData.domain_age} days
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">WHOIS Server:</div>
                    nestnepal.com/whois
                  </div>
                </div>

                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1">
                  <div className="font-[700] text-[20px] mb-2">Nameservers</div>
                  {whoisData.nameservers.map((nameserver) => (
                    <div> {nameserver} </div>
                  ))}
                  <div className="font-[700] text-[20px] mt-10 mb-2">
                    Registrar Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">ID:</div>

                    {whoisData.registrar.iana_id}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Name:</div>

                    {whoisData.registrar.name}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">URL:</div>

                    {whoisData.registrar.url}
                  </div>
                </div>

                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1">
                  <div className="font-[700] text-[20px] mb-2">
                    Registrant Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Name:</div>
                    {whoisData.registrant.name}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Organization:</div>
                    {whoisData.registrant.organization}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Street Address:</div>
                    {whoisData.registrant.street_address}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">City:</div>
                    {whoisData.registrant.city}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Region:</div>
                    {whoisData.registrant.region}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Zip Code:</div>
                    {whoisData.registrant.zip_code}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Country:</div>
                    {whoisData.registrant.country}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Phone:</div>
                    {whoisData.registrant.phone}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Fax:</div>
                    {whoisData.registrant.fax}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Email:</div>
                    {whoisData.registrant.email}
                  </div>
                </div>

                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1">
                  <div className="font-[700] text-[20px] mb-2">
                    Admin Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Name:</div>
                    {whoisData.admin.name}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Organization:</div>
                    {whoisData.admin.organization}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Street Address:</div>
                    {whoisData.admin.street_address}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">City:</div>
                    {whoisData.admin.city}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Region:</div>
                    {whoisData.admin.region}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Zip Code:</div>
                    {whoisData.admin.zip_code}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Country:</div>
                    {whoisData.admin.country}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Phone:</div>
                    {whoisData.admin.phone}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Fax:</div>
                    {whoisData.admin.fax}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Email:</div>
                    {whoisData.admin.email}
                  </div>
                </div>

                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1">
                  <div className="font-[700] text-[20px] mb-2">
                    Tech Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Name:</div>
                    {whoisData.tech.name}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Organizaiton:</div>
                    {whoisData.tech.organization}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Street Address:</div>
                    {whoisData.tech.street_address}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">City:</div>
                    {whoisData.tech.city}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Region:</div>
                    {whoisData.tech.region}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Zip Code:</div>
                    {whoisData.tech.zip_code}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Country:</div>
                    {whoisData.tech.country}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Phone:</div>
                    {whoisData.tech.phone}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Fax:</div>
                    {whoisData.tech.fax}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Email:</div>
                    {whoisData.tech.email}
                  </div>
                </div>

                <div className="flex flex-col shadow-md p-5 rounded-lg gap-1">
                  <div className="font-[700] text-[20px] mb-2">
                    Billing Details
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Name:</div>
                    {whoisData.billing.name}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Organizaiton:</div>
                    {whoisData.billing.organization}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Street Address:</div>
                    {whoisData.billing.street_address}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">City:</div>
                    {whoisData.billing.city}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Region:</div>
                    {whoisData.billing.region}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Zip Code:</div>
                    {whoisData.billing.zip_code}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Country:</div>
                    {whoisData.billing.country}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Phone:</div>
                    {whoisData.billing.phone}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Fax:</div>
                    {whoisData.billing.fax}
                  </div>
                  <div className="flex">
                    <div className="font-[500] me-3">Email:</div>
                    {whoisData.billing.email}
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Hero;
