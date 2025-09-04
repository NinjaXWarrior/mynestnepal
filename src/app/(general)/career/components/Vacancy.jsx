"use client";
import React, { useState } from "react";
import { ArrowUpRight, MapPin, Clock, Frown, FrownIcon } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

import jobsData from "./CurrentVacancy.json";
import Link from "next/link";

const categories = [
  "View All",
  "Customer Service",
  "Design",
  "Development",
  "Marketing",
];

export default function Vacancy() {
  const [selectedCategory, setSelectedCategory] = useState("View All");
  const [currentPage, setCurrentPage] = useState(1);

  const jobsPerPage = 5;

  const regularJobs = jobsData.filter((job) => job.id !== undefined);
  const specialJob = jobsData.find((job) => !job.id);

  const jobsWithCategories = regularJobs.map((job) => {
    if (job.post.includes("Customer Service")) {
      return { ...job, category: "Customer Service" };
    } else if (job.post.includes("Design")) {
      return { ...job, category: "Design" };
    } else if (job.post.includes("Developer")) {
      return { ...job, category: "Development" };
    } else {
      return { ...job, category: "Other" };
    }
  });

  const filteredJobs =
    selectedCategory === "View All"
      ? jobsWithCategories
      : jobsWithCategories.filter((job) => job.category === selectedCategory);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container my-6 md:my-12 relative" id="application">
      <div className="absolute -top-32 -right-24 h-[400px] w-[400px] lg:min-h-[400px] lg:min-w-[400px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(59,_98,_254,_0.2)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
      <div className="absolute -top-52 -right-40 h-[500px] w-[500px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(72,_172,_239,_0.4)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
      <span
        className={
          "text-[#0073FF] border-[1px] border-[#0073FF] rounded-full px-3 py-1 md:px-4 md:py-2 font-bold text-sm md:text-lg leading-6 " +
          poppinsfont.className
        }
      >
        We're hiring!
      </span>

      <h2
        className={
          "font-semibold text-[22px] sm:text-3xl md:text-[50px] !leading-[120%] text-black mt-4 md:mt-5 " +
          montserratfont.className
        }
      >
        Be part of our mission
      </h2>
      <p
        className={
          "font-medium text-sm sm:text-base md:text-lg !leading-[140%] text-[#12141D] max-w-xl mt-2 " +
          dmsansfont.className
        }
      >
        We're looking for passionate people to join our mission. We value clear
        communication, hardwork and full responsibility.
      </p>

      <div className="flex flex-wrap gap-2 md:gap-3 mt-6 md:mt-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentPage(1);
            }}
            className={`px-3 py-1 md:px-5 md:py-1.5 rounded-full border border-[#000000] transition font-bold text-xs md:text-sm leading-6 ${
              poppinsfont.className
            } ${
              selectedCategory === cat
                ? "bg-black text-white"
                : "text-black  hover:bg-[#f0f0f0]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 md:mt-10">
        <hr className="h-[2px] bg-[#DEDEDE]" />
        {currentJobs.length > 0 ? (
          <>
            {currentJobs.map((job) => (
              <div
                key={job.id}
                className="flex justify-between flex-col gap-4 sm:flex-row items-start py-6 md:py-8 border-b-[2px] border-[#DEDEDE]"
              >
                <div className="">
                  <h3
                    className={
                      "font-bold text-lg sm:text-xl md:text-[30px] leading-6 text-black " +
                      poppinsfont.className
                    }
                  >
                    {job.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-sm sm:text-base md:text-lg leading-[140%] text-[#12141D] mt-2 md:mt-4 max-w-3xl " +
                      dmsansfont.className
                    }
                  >
                    {job.post_desc}
                  </p>

                  <div className="flex flex-wrap gap-2 md:gap-3 mt-3 md:mt-4">
                    <span
                      className={
                        "font-bold text-xs md:text-sm leading-6 text-black flex items-center justify-center gap-1 border-[1px] border-black rounded-full px-2 py-1 " +
                        poppinsfont.className
                      }
                    >
                      <MapPin size={14} className="md:w-4" />
                      {job.location}
                    </span>
                    <span
                      className={
                        "font-bold text-xs md:text-sm leading-6 text-black flex items-center justify-center gap-1 border-[1px] border-black rounded-full px-2 py-1 " +
                        poppinsfont.className
                      }
                    >
                      <Clock size={14} className="md:w-4" />
                      {job.type}
                    </span>
                  </div>
                </div>

                <Link
                  href={job.applyLink}
                  className={
                    "flex items-center gap-1 font-bold text-xl md:text-[30px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " +
                    poppinsfont.className
                  }
                >
                  {job.buttonName} <ArrowUpRight size={28} className="md:w-9" />
                </Link>
              </div>
            ))}

            {specialJob && (
              <div className="flex flex-col md:flex-row justify-between items-start py-6 md:py-8 border-b-[2px] border-[#DEDEDE]">
                <div className="">
                  <h3
                    className={
                      "font-bold text-xl md:text-[30px] leading-6 text-black " +
                      poppinsfont.className
                    }
                  >
                    {specialJob.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-base md:text-lg leading-[140%] text-[#12141D] mt-3 md:mt-4 " +
                      dmsansfont.className
                    }
                  >
                    {specialJob.location}
                  </p>
                </div>

                <Link
                  href={specialJob.applyLink}
                  className={
                    "flex items-center gap-1 font-bold text-xl md:text-[30px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " +
                    poppinsfont.className
                  }
                >
                  {specialJob.buttonName}{" "}
                  <ArrowUpRight size={28} className="md:w-9" />
                </Link>
              </div>
            )}
          </>
        ) : (
          <>
            <p
              className={
                "text-[#666666] font-bold text-base md:text-lg leading-6 flex flex-col justify-center items-center mt-4 h-[30vh] md:h-[40vh] " +
                poppinsfont.className
              }
            >
              <span className="mb-6">
                <FrownIcon size={90} />
              </span>
              No vacancies found
            </p>

            {specialJob && (
              <div className="flex flex-col md:flex-row justify-between items-start py-6 md:py-8 border-b-[2px] border-[#DEDEDE]">
                <div className="">
                  <h3
                    className={
                      "font-bold text-xl md:text-[30px] leading-6 text-black " +
                      poppinsfont.className
                    }
                  >
                    {specialJob.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-base md:text-lg leading-[140%] text-[#12141D] mt-3 md:mt-4 " +
                      dmsansfont.className
                    }
                  >
                    {specialJob.location}
                  </p>
                </div>

                <Link
                  href={specialJob.applyLink}
                  className={
                    "flex items-center gap-1 font-bold text-xl md:text-[30px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " +
                    poppinsfont.className
                  }
                >
                  {specialJob.buttonName}{" "}
                  <ArrowUpRight size={28} className="md:w-9" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 md:gap-3 mt-6 md:mt-8">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 md:px-4 md:py-2 border rounded text-sm md:text-base disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-1 md:px-4 md:py-2 border rounded text-sm md:text-base ${
                currentPage === i + 1
                  ? "bg-black text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 md:px-4 md:py-2 border rounded text-sm md:text-base disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
