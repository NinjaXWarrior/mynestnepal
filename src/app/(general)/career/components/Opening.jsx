"use client";
import { ArrowUpRight, Clock, FrownIcon, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import jobsData from "./CurrentVacancy.json";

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
      <span
        className={
          " bg-[linear-gradient(94deg,_#89BFFF_0%,_#E6F2FF_20%,_#EBF4FF_80%,_#89BFFF_100%)]  hero-badge rounded-full px-3 py-1 md:px-4 md:py-2 f text-sm md:text-lg leading-6 " 
        }
      >
        We're hiring!
      </span>

      <h2
        className={
          "font-semibold text-[22px] sm:text-3xl md:text-[50px] !leading-[120%] text-black mt-4 md:mt-5 " 
        }
      >
        Be part of our mission
      </h2>
      <p
        className={
          "font-medium text-sm sm:text-base md:text-xl !leading-[140%] text-[#12141D] max-w-xl mt-2 " 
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
            className={`px-3 py-1 md:px-5 md:py-1.5 rounded-full border border-[#000000] transition font-bold text-xs md:text-sm leading-6 $
            } ${
              selectedCategory === cat
                ? "bg-[linear-gradient(115deg,#1A326D_28.83%,#045DC3_118.14%)] text-white border-transparent"
                : "text-black  hover:bg-[#f0f0f0]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

     <div className="grid lg:grid-cols-3 gap-10">
       <div className="mt-8 md:mt-10 lg:col-span-2">
        <hr className="border-b border-t-0 border-[#DEDEDE]" />
        {currentJobs.length > 0 ? (
          <>
            {currentJobs.map((job) => (
              <div
                key={job.id}
                className="flex justify-between flex-col gap-4 sm:flex-row items-start py-6 md:py-8 border-b border-[#DEDEDE]"
              >
                <div className="">
                  <h3
                    className={
                      "font-bold text-lg sm:text-xl md:text-[30px] leading-6 text-black " 
                    }
                  >
                    {job.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-sm sm:text-base md:text-lg leading-[140%] text-[#12141D] mt-2 md:mt-4 max-w-3xl " 
                    }
                  >
                    {job.post_desc}
                  </p>

                  <div className="flex flex-wrap gap-2 md:gap-3 mt-3 md:mt-4">
                    <span
                      className={
                        "font-medium text-xs tracking-wide md:text-sm leading-6 text-black flex items-center justify-center gap-1 border-[1px] border-black rounded-full px-4 py-1 " 
                      }
                    >
                      {job.location}
                    </span>
                    <span
                      className={
                        "font-medium text-xs tracking-wide md:text-sm leading-6 text-black flex items-center justify-center gap-1 border-[1px] border-black rounded-full px-4 py-1 " 
                      }
                    >
                      {job.type}
                    </span>
                  </div>
                </div>

                <Link
                  href={job.applyLink}
                  className={
                    "flex items-center text-nowrap gap-1 font-bold text-xl md:text-[20px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " 
                  }
                >
                    {job.buttonName} <svg xmlns="http://www.w3.org/2000/svg" width="36" height="28" viewBox="0 0 36 28" fill="none">
    <path d="M12.168 8.16699H23.8346V19.8337" stroke="black" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.168 19.8337L23.8346 8.16699" stroke="black" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
                </Link>
              </div>
            ))}

            {specialJob && (
              <div className="flex flex-col md:flex-row justify-between items-start py-6 md:py-8 border-b border-[#DEDEDE]">
                <div className="">
                  <h3
                    className={
                      "font-bold text-xl md:text-[30px] leading-6 text-black " 
                    }
                  >
                    {specialJob.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-base md:text-lg leading-[140%] text-[#12141D] mt-3 md:mt-4 " 
                    }
                  >
                    {specialJob.location}
                  </p>
                </div>

                <Link
                  href={specialJob.applyLink}
                  className={
                    "flex items-center text-nowrap! gap-1 font-bold text-xl md:text-[20px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " 
                  }
                >
                  {specialJob.buttonName}{" "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="28" viewBox="0 0 36 28" fill="none">
    <path d="M12.168 8.16699H23.8346V19.8337" stroke="black" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.168 19.8337L23.8346 8.16699" stroke="black" stroke-width="2.33333" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
                </Link>
              </div>
            )}
          </>
        ) : (
          <>
            <p
              className={
                "text-[#666666] font-bold text-base md:text-lg leading-6 flex flex-col justify-center items-center mt-4 h-[30vh] md:h-[40vh] " 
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
                      "font-bold text-xl md:text-[30px] leading-6 text-black " 
                    }
                  >
                    {specialJob.post}
                  </h3>
                  <p
                    className={
                      "font-medium text-base md:text-lg leading-[140%] text-[#12141D] mt-3 md:mt-4 " 
                    }
                  >
                    {specialJob.location}
                  </p>
                </div>

                <Link
                  href={specialJob.applyLink}
                  className={
                    "flex items-center gap-1 font-bold text-xl md:text-[30px] leading-6 text-black hover:underline self-end md:self-auto mt-2 md:mt-0 " 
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
      <div className="lg:sticky top-5 h-fit rounded-2xl space-y-4 p-4 xl:p-6 text-white w-full bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)]">
          <h3 className="text-[20px] font-bold">Stay Updated on Openings</h3>

          <p>Don't worry if you don't see the perfect role for you right now. Be sure to follow Nest Nepal on LinkedIn and you'll see all our roles as they go live!</p>

          <button className="flex gap-2 items-center font-medium">Follow us on Linkedin
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="28" viewBox="0 0 36 28" fill="none">
              <path d="M12.168 8.16699H23.8346V19.8337" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M12.168 19.8337L23.8346 8.16699" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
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