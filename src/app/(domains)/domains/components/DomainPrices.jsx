"use client";

import { useState } from "react";




const initialDomainData= [
  {
    "extension": ".com",
    "firstYear": "Rs.2,500.00",
    "secondYear": "Rs.2,500.00",
    "thirdYear": "Rs.2,500.00"
  },
  {
    "extension": ".net",
    "firstYear": "Rs.3,000.00",
    "secondYear": "Rs.3,000.00",
    "thirdYear": "Rs.3,000.00"
  },
  {
    "extension": ".org",
    "firstYear": "Rs.3,000.00",
    "secondYear": "Rs.3,000.00",
    "thirdYear": "Rs.3,000.00"
  },
  {
    "extension": ".in",
    "firstYear": "Rs.1,500.00",
    "secondYear": "Rs.1,500.00",
    "thirdYear": "Rs.1,500.00"
  },
  {
    "extension": ".info",
    "firstYear": "Rs.5,000.00",
    "secondYear": "Rs.5,000.00",
    "thirdYear": "Rs.5,000.00"
  },
  {
    "extension": ".xyz",
    "firstYear": "Rs.500.00",
    "secondYear": "Rs.3,000.00",
    "thirdYear": "Rs.3,000.00"
  },
  {
    "extension": ".in.net",
    "firstYear": "Rs.348.73",
    "secondYear": "Rs.1,236.03",
    "thirdYear": "Rs.1,442.38"
  },
  {
    "extension": ".online",
    "firstYear": "Rs.1,204.76",
    "secondYear": "Rs.8,286.00",
    "thirdYear": "Rs.8,286.00"
  },
  {
    "extension": ".site",
    "firstYear": "Rs.1,000.00",
    "secondYear": "Rs.6,399.00",
    "thirdYear": "Rs.6,399.00"
  },
  {
    "extension": ".pw",
    "firstYear": "Rs.472.54",
    "secondYear": "Rs.3,093.18",
    "thirdYear": "Rs.5,156.67"
  },
  {
    "extension": ".it.com",
    "firstYear": "Rs.720.16",
    "secondYear": "Rs.4,950.32",
    "thirdYear": "Rs.4,950.32"
  },
  {
    "extension": ".me",
    "firstYear": "Rs.3,500.00",
    "secondYear": "Rs.3,500.00",
    "thirdYear": "Rs.3,500.00"
  },
  {
    "extension": ".biz",
    "firstYear": "Rs.1,300.00",
    "secondYear": "Rs.3,000.00",
    "thirdYear": "Rs.3,000.00"
  },
  {
    "extension": ".io",
    "firstYear": "Rs.7,200.00",
    "secondYear": "Rs.7,840.00",
    "thirdYear": "Rs.7,840.00"
  },
  {
    "extension": ".dev",
    "firstYear": "Rs.2,319.00",
    "secondYear": "Rs.2,319.00",
    "thirdYear": "Rs.2,319.00"
  },
  {
    "extension": ".store",
    "firstYear": "Rs.1,759.00",
    "secondYear": "Rs.6,559.00",
    "thirdYear": "Rs.6,559.00"
  },
  {
    "extension": ".digital",
    "firstYear": "Rs.400.00",
    "secondYear": "Rs.9,000.00",
    "thirdYear": "Rs.9,000.00"
  },
  {
    "extension": ".co",
    "firstYear": "Rs.2,199.00",
    "secondYear": "Rs.5,999.00",
    "thirdYear": "Rs.5,999.00"
  },
  {
    "extension": ".company",
    "firstYear": "Rs.2,588.57",
    "secondYear": "Rs.2,588.57",
    "thirdYear": "Rs.2,588.57"
  },
  {
    "extension": ".associates",
    "firstYear": "Rs.2,893.33",
    "secondYear": "Rs.5,750.47",
    "thirdYear": "Rs.5,750.47"
  },
  {
    "extension": ".ca",
    "firstYear": "Rs.1,499.00",
    "secondYear": "Rs.1,499.00",
    "thirdYear": "Rs.1,499.00"
  },
  {
    "extension": ".asia",
    "firstYear": "Rs.1,372.80",
    "secondYear": "Rs.3,900.80",
    "thirdYear": "Rs.3,900.80"
  },
  {
    "extension": ".app",
    "firstYear": "Rs.1,857.13",
    "secondYear": "Rs.3,850.46",
    "thirdYear": "Rs.3,990.78"
  },
  {
    "extension": ".ai",
    "firstYear": "Rs.27,299.00",
    "secondYear": "Rs.30,499.00",
    "thirdYear": "Rs.30,499.00"
  },
  {
    "extension": ".cc",
    "firstYear": "Rs.1,029.68",
    "secondYear": "Rs.2,061.42",
    "thirdYear": "Rs.2,061.42"
  },
  {
    "extension": ".com.np",
    "firstYear": "N/A",
    "secondYear": "N/A",
    "thirdYear": "N/A"
  }
]

const categoryMap = {
  Popular: [".com", ".net", ".org", ".in", ".co", ".me", ".biz", ".info"],
  Tech: [".io", ".dev", ".app", ".ai", ".digital", ".online", ".site", ".xyz"],
  Commerce: [".store", ".company", ".associates", ".cc", ".it.com", ".pw"],
};

function CompareDomainPrices() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(5);

  const filteredDomains = initialDomainData.filter((domain) => {
    const matchesSearch = domain.extension.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === "All" || (categoryMap[category] ?? []).includes(domain.extension);
    return matchesSearch && matchesCategory;
  });

  const visibleDomains = filteredDomains.slice(0, visibleCount);

  return (
    <div className=" pt-4 pb-16 px-4">
      <div className="container mx-auto">
        {/* Title Heading */}
        <h2
          className={
            "text-3xl md:text-[40px] font-bold text-center text-[#111111] mb-12 tracking-tight " 
          }
        >
          Compare Domain Extension Prices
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
                onChange={(e) => { setCategory(e.target.value); setVisibleCount(5); }}
                className="w-full px-4 py-2 text-base text-black bg-white border border-gray-200 rounded-lg appearance-none focus:outline-hidden focus:border-[#1546A0] transition-colors cursor-pointer"
              >
                <option value="All">All</option>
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
                      <td className="py-4.5 px-6 font-bold text-[#045DC3] cursor-pointer ">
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