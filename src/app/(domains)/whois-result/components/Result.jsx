"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { poppinsfont } from "@/components/font/poppins";
import { Globe } from "lucide-react";
import { User } from "lucide-react";
import { Lock } from "lucide-react";
import { Settings } from "lucide-react";
import Link from "next/link";
import { WhoisContexts } from "@/context/WhoisContext";
import { dmsansfont } from "@/components/font/dmsans";

const Result = () => {
  const searchParams = useSearchParams();
  const { whois } = React.useContext(WhoisContexts);
  const router = useRouter();

  const domain = searchParams.get("domain");

  useEffect(() => {
    if (!whois) {
      router.push(`/whois`);
    }
  }, []);

  return (
    <div className="container py-10">
      {whois && (
        <div>
          {whois.error ? (
            <div className="">
              {whois.error.error_code === 10006 ? (
                <div className="w-full text-center min-h-[25vh] flex flex-col items-center justify-center font-[500] text-2xl">
                  <div>
                    No WHOIS data found for{" "}
                    <span className="text-primaryBlue font-bold">
                      &nbsp;{domain}
                    </span>
                  </div>
                  <div className="p-5 shadow-md rounded-3xl mt-12 text-[20px] flex flex-col items-center justify-center">
                    <div>
                      <span className="text-primaryBlue font-bold">
                        {domain}
                      </span>{" "}
                      might be available for registration.
                    </div>
                    <Link
                      href={`https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query=${domain}`}
                      className="mt-4 py-1 px-3 text-[12px] text-white rounded-lg bg-primaryBlue hover:bg-secondaryBlue"
                    >
                      Add to cart
                    </Link>
                  </div>
                </div>
              ) : (
                <>{whois.error.error_message}</>
              )}
            </div>
          ) : (
            <>
              <div className={"font-[500] text-[20px] " + poppinsfont}>
                {domain} - Domain Details
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8">
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll no-scrollbar">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Globe /> Domain Information
                  </div>
                  <div className={" " + dmsansfont}>
                    <table className={"whois-data " + dmsansfont}>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Domain:
                            </div>
                          </div>
                        </td>
                        <td>{whois.domain ? whois.domain : domain}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Registrar:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrar.name}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Status:
                            </div>
                          </div>
                        </td>
                        <td>{whois.status}</td>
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
                          {whois.status.includes("clientTransferProhibited")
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
                          {new Date(whois.create_date).toLocaleString("ne-NP")}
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
                          {new Date(whois.update_date).toLocaleString("ne-NP")}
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
                          {new Date(whois.expire_date).toLocaleString("ne-NP")}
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
                            {whois.nameservers.map((nameserver) => (
                              <div>{nameserver}</div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll no-scrollbar">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <User /> Registrant Contact
                  </div>
                  <div className={" " + dmsansfont}>
                    <table className={"whois-data " + dmsansfont}>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Name:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.name}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Organization:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.organization}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Street:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.street_address}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              City:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.city}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Region:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.region}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Zip Code:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.zip_code}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Country:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.country}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Phone:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.phone}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Fax:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.fax}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Email:
                            </div>
                          </div>
                        </td>
                        <td>{whois.registrant.email}</td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll no-scrollbar">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Lock /> Administrative Contact
                  </div>
                  <div className={" " + dmsansfont}>
                    <table className={"whois-data " + dmsansfont}>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Name:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.name}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Organization:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.organization}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Street:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.street_address}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              City:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.city}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Region:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.region}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Zip Code:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.zip_code}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Country:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.country}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Phone:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.phone}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Fax:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.fax}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Email:
                            </div>
                          </div>
                        </td>
                        <td>{whois.admin.email}</td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] pt-6 overflow-scroll no-scrollbar">
                  <div
                    className={
                      "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                      poppinsfont
                    }
                  >
                    <Settings /> Technical Contact
                  </div>
                  <div className={" "+ dmsansfont}>
                    <table className={"whois-data " + dmsansfont}>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Name:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.name}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Organization:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.organization}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Street:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.street_address}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              City:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.city}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Region:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.region}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Zip Code:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.zip_code}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Country:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.country}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Phone:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.phone}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Fax:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.fax}</td>
                      </tr>
                      <tr>
                        <td>
                          <div className="px-8">
                            <div className="font-[500] me-3 text-[#474747]">
                              Email:
                            </div>
                          </div>
                        </td>
                        <td>{whois.tech.email}</td>
                      </tr>
                    </table>
                  </div>
                </div>
              </div>
              <div className="flex flex-col bg-[#F5F5F5] justify-start rounded-[16px] mt-10 py-6 overflow-scroll no-scrollbar">
                <div
                  className={
                    "flex items-center justify-start gap-3 px-8 font-[500] text-[20px] mb-6 " +
                    poppinsfont
                  }
                >
                  RAW WHOIS Data
                </div>
                <table className={" " + dmsansfont}>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain:
                        </div>
                      </div>
                    </td>
                    <td>{whois.domain ? whois.domain : domain}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain ID:
                        </div>
                      </div>
                    </td>
                    <td>{whois.domain_id}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrar:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrar.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Status:
                        </div>
                      </div>
                    </td>
                    <td>{whois.status}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Creation Date:
                        </div>
                      </div>
                    </td>
                    <td>{whois.create_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Updated Date:
                        </div>
                      </div>
                    </td>
                    <td>{whois.update_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Expiration Date:
                        </div>
                      </div>
                    </td>
                    <td>{whois.expire_date}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Domain Age:
                        </div>
                      </div>
                    </td>
                    <td>{whois.domain_age}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Whois Server:
                        </div>
                      </div>
                    </td>
                    <td>{whois.whois_server}</td>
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
                        {whois.nameservers.map((nameserver) => (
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
                    <td>{whois.registrant.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Street:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant City:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Region:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Country:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Registrant Email:
                        </div>
                      </div>
                    </td>
                    <td>{whois.registrant.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Name:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Street:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin City:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Region:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Country:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Admin Email:
                        </div>
                      </div>
                    </td>
                    <td>{whois.admin.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Name:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Street:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech City:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Region:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Country:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Tech Email:
                        </div>
                      </div>
                    </td>
                    <td>{whois.tech.email}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Name:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.name}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Organization:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.organization}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Street:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.street_address}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing City:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.city}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Region:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.region}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Zip Code:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.zip_code}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Country:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.country}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Phone:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.phone}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Fax:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.fax}</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="px-8">
                        <div className="font-[500] me-3 text-[#474747]">
                          Billing Email:
                        </div>
                      </div>
                    </td>
                    <td>{whois.billing.email}</td>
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
