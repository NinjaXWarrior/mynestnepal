"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { poppinsfont } from "@/components/font/poppins";
import { Globe } from "lucide-react";
import { User } from "lucide-react";
import { Lock } from "lucide-react";
import { Settings } from "lucide-react";
import ClipLoader from "react-spinners/ClipLoader";
import Link from "next/link";

const Result = () => {
  const searchParams = useSearchParams();

  const domain = searchParams.get("domain");

  const [loading, setLoading] = React.useState(true);
  const [whoisData, setWhoisData] = React.useState(null);

  useEffect(() => {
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
    getData();
  }, [domain]);

  return (
    <div className="container py-10">
      {loading && (
        <div className="min-h-[85vh] flex items-center justify-center">
          <ClipLoader />
        </div>
      )}
      {whoisData && (
        <div>
          {whoisData.error ? (
            <div className="">
              {whoisData.error.error_code === 10006 ? (
                <div className="w-full text-center min-h-[25vh] flex flex-col items-center justify-center font-[500] text-2xl">
                  <div>
                    No WHOIS data found for{" "}
                    <span className="text-[#1818B3] font-bold">
                      &nbsp;{domain}
                    </span>
                  </div>
                  <div className="p-5 shadow-md rounded-3xl mt-12 text-[20px] flex flex-col items-center justify-center">
                    <div>
                      <span className="text-[#1818B3] font-bold">{domain}</span>{" "}
                      might be available for registration.
                    </div>
                    <Link
                      href={`https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=${domain}`}
                      className="mt-4 py-1 px-3 text-[12px] text-white rounded-lg bg-[#1818B3] hover:bg-[#1d2a5b]"
                    >
                      Add to cart
                    </Link>
                  </div>
                </div>
              ) : (
                <>{whoisData.error.error_message}</>
              )}
            </div>
          ) : (
            <>
              <div className={"font-[500] text-[20px] " + poppinsfont}>
                {domain} - Domain Details
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8">
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Globe /> Domain Information
                  </div>
                  <table className="whois-data">
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Domain:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.domain ? whoisData.domain : domain}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Registrar:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrar.name}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Status:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.status}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Transfer:
                          </div>
                        </div>
                      </td>
                      <td>
                        {whoisData.status.includes("clientTransferProhibited")
                          ? "Not Allowed"
                          : "Allowed"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Creation Date:
                          </div>
                        </div>
                      </td>
                      <td>
                        {new Date(whoisData.create_date).toLocaleString(
                          "ne-NP"
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Updated Date:
                          </div>
                        </div>
                      </td>
                      <td>
                        {new Date(whoisData.update_date).toLocaleString(
                          "ne-NP"
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Expiration Date:
                          </div>
                        </div>
                      </td>
                      <td>
                        {new Date(whoisData.expire_date).toLocaleString(
                          "ne-NP"
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            NameServers:
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-col">
                          {whoisData.nameservers.map((nameserver) => (
                            <div>{nameserver}</div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <User /> Registrant Contact
                  </div>
                  <table className="whois-data">
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Name:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.name}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Organization:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.organization}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Street:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.street_address}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            City:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.city}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Region:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.region}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Zip Code:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.zip_code}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Country:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.country}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Phone:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.phone}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Fax:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.fax}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Email:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.registrant.email}</td>
                    </tr>
                  </table>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Lock /> Administrative Contact
                  </div>
                  <table className="whois-data">
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Name:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.name}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Organization:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.organization}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Street:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.street_address}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            City:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.city}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Region:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.region}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Zip Code:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.zip_code}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Country:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.country}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Phone:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.phone}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Fax:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.fax}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Email:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.admin.email}</td>
                    </tr>
                  </table>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Settings /> Technical Contact
                  </div>
                  <table className="whois-data">
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Name:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.name}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Organization:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.organization}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Street:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.street_address}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            City:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.city}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Region:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.region}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Zip Code:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.zip_code}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Country:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.country}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Phone:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.phone}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Fax:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.fax}</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="px-8">
                          <div className="font-[500] me-3 text-[#474747]">
                            Email:
                          </div>
                        </div>
                      </td>
                      <td>{whoisData.tech.email}</td>
                    </tr>
                  </table>
                </div>
              </div>
              <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] mt-10 py-6">
                <div
                  className={
                    "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                    poppinsfont
                  }
                >
                  RAW WHOIS Data
                </div>
                <table>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.domain ? whoisData.domain : domain}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain ID:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.domain_id}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrar:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrar.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Status:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.status}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Creation Date:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.create_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Updated Date:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.update_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Expiration Date:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.expire_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain Age:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.domain_age}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Whois Server:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.whois_server}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          NameServers:
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-col">
                        {whoisData.nameservers.map((nameserver) => (
                          <div>{nameserver}</div>
                        ))}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Name:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Street:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant City:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Region:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Country:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Email:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.registrant.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Name:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Street:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin City:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Region:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Country:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Email:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.admin.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Name:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Street:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech City:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Region:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Country:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Email:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.tech.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Name:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Street:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing City:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Region:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Country:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Email:
                        </div>
                      </div>
                    </td>
                    <td>{whoisData.billing.email}</td>
                  </tr>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Result;
