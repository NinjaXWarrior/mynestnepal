"use client";

import React from "react";
import { poppinsfont } from "@/components/font/poppins";
import TeamText from "./TeamText";
import AboutCompany from "./AboutCompany";
import Teams from "./Teams";
import { useSearchParams } from "next/navigation";
import Clients from "./Clients";
import ClientsText from "./ClientsText";

const Toggler = () => {
  const searchParams = useSearchParams();
  let side = searchParams.get("side");

  const [activeTab, setActiveTab] = React.useState(side || "about");

  return (
    <div className="pt-8 w-full">
      <div className="container">
        <div className="flex flex-row items-center justify-between w-fit gap-10">
          <div
            onClick={() => setActiveTab("about")}
            className={
              `${
                activeTab === "about"
                  ? "!border-b-primaryBlue !text-primaryBlue"
                  : ""
              } cursor-pointer font-[500] text-[18px] text-[#707070] border-b-2 border-b-transparent hover:border-b-primaryBlue hover:text-primaryBlue transition-all ease-in-out duration-300 ` +
              poppinsfont
            }
          >
            About Company
          </div>
          <div
            onClick={() => setActiveTab("team")}
            className={
              `${
                activeTab === "team"
                  ? "!border-b-primaryBlue !text-primaryBlue"
                  : ""
              } cursor-pointer font-[500] text-[18px] text-[#707070] border-b-2 border-b-transparent hover:border-b-primaryBlue hover:text-primaryBlue transition-all ease-in-out duration-300 ` +
              poppinsfont
            }
          >
            Our Team
          </div>
          <div
            onClick={() => setActiveTab("clients")}
            className={
              `${
                activeTab === "clients"
                  ? "!border-b-primaryBlue !text-primaryBlue"
                  : ""
              } cursor-pointer font-[500] text-[18px] text-[#707070] border-b-2 border-b-transparent hover:border-b-primaryBlue hover:text-primaryBlue transition-all ease-in-out duration-300 ` +
              poppinsfont
            }
          >
            Our Clients
          </div>
        </div>
      </div>

      {activeTab === "about" && (
        <>
          <AboutCompany />
        </>
      )}

      {activeTab === "team" && (
        <>
          <TeamText />
          <Teams />
        </>
      )}

      {activeTab === "clients" && (
        <>
        <ClientsText />
          <Clients />
        </>
      )}
    </div>
  );
};

export default Toggler;
