"use client";

import { useState } from "react";
import { montserratfont } from "@/components/font/montserrat";



const initialDomainData= [
  { extension: ".com", firstYear: "$0.01", secondYear: "$19.99/yr", thirdYear: "$9.99" },
  { extension: ".tech", firstYear: "$6.99", secondYear: "$63.99/yr", thirdYear: "$53.99" },
  { extension: ".xyz", firstYear: "$0.99", secondYear: "$18.99/yr", thirdYear: "$13.99" },
  { extension: ".shop", firstYear: "$0.99", secondYear: "$34.99/yr", thirdYear: "$27.99" },
  { extension: ".org", firstYear: "$8.99", secondYear: "$17.99/yr", thirdYear: "$12.99" },
  { extension: ".online", firstYear: "$0.99", secondYear: "$35.99/yr", thirdYear: "$30.99" },
  { extension: ".pro", firstYear: "$2.99", secondYear: "$28.99/yr", thirdYear: "$20.99" },
  { extension: ".store", firstYear: "$0.99", secondYear: "$54.99/yr", thirdYear: "$46.99" },
  { extension: ".space", firstYear: "$0.99", secondYear: "$32.99/yr", thirdYear: "$27.99" },
  { extension: ".site", firstYear: "$0.99", secondYear: "$38.99/yr", thirdYear: "$32.99" },
];

function CompareDomainPrices() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("Popular");
  const [visibleCount, setVisibleCount] = useState(5); // Initially show 5 rows as per standard table logic, expanding to more

  // Handle row filtering based on user input
  const filteredDomains = initialDomainData.filter((domain) =>
    domain.extension.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const visibleDomains = filteredDomains.slice(0, visibleCount);

  return (
    <div className=" pt-4 pb-16 px-4">
      <div className="container mx-auto">
        {/* Title Heading */}
        <h2
          className={
            "text-3xl md:text-[40px] font-bold text-center text-[#111111] mb-12 tracking-tight " +
            montserratfont
          }
        >
          Compare domain extension prices
        </h2>

        {/* Filters and Inputs Layout Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 items-end justify-center mb-8 max-w-3xl mx-auto">
          {/* Search Bar Input */}
          <div className="w-full sm:w-72 relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Find a domain extension"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-base text-black border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#1546A0] transition-colors"
            />
          </div>

          {/* Dropdown Selector Component */}
          <div className="w-full sm:w-72">
            <label className="block text-base font-bold text-black mb-1.5">Choose from</label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 text-base text-black bg-white border border-gray-200 rounded-lg appearance-none focus:outline-hidden focus:border-[#1546A0] transition-colors cursor-pointer"
              >
                <option value="Popular">Popular</option>
                <option value="Tech">Tech</option>
                <option value="Commerce">Commerce</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Comparison Table Container */}
        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-xs bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-lgs font-semibold text-black bg-white">
                  <th className="py-5 px-6 font-bold">Domain extension</th>
                  <th className="py-5 px-6 font-bold">First year</th>
                  <th className="py-5 px-6 font-bold">Second year</th>
                  <th className="py-5 px-6 font-bold">Third year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-base">
                {visibleDomains.length > 0 ? (
                  visibleDomains.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4.5 px-6 font-bold text-[#045DC3] cursor-pointer hover:underline">
                        {row.extension}
                      </td>
                      <td className="py-4.5 px-6 text-gray-800">{row.firstYear}</td>
                      <td className="py-4.5 px-6 text-gray-800">{row.secondYear}</td>
                      <td className="py-4.5 px-6 text-gray-800">{row.thirdYear}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500">
                      No matching extensions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Bottom Show More Expansion Trigger action */}
          {visibleCount < filteredDomains.length && (
            <div className="py-6 flex justify-center border-t border-gray-100">
              <button
                onClick={() => setVisibleCount((prev) => prev + 5)}
                className="px-8 py-2.5 border border-[#1546A0] text-[#1546A0] font-medium text-base rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                Show more
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompareDomainPrices;