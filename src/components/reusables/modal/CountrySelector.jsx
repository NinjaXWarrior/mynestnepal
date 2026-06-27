"use client";

import { memo, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronDown, Search } from "lucide-react";
import Dropdown from "./Dropdown";
import { COUNTRIES, formatPhone } from "./constants";

function CountrySelector({ selectedCountry, onCountryChange, phoneValue, onPhoneChange, error }) {
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => c.searchText.includes(q));
  }, [countryQuery]);

  const handleCountrySelect = useCallback((country) => {
    setCountryOpen(false);
    setCountryQuery("");
    onCountryChange(country);
  }, [onCountryChange]);

  const handleClose = useCallback(() => setCountryOpen(false), []);
  const handleToggle = useCallback(() => setCountryOpen((prev) => !prev), []);

  const prefix = selectedCountry.code + " ";
  const localValue = phoneValue.startsWith(prefix) ? phoneValue.slice(prefix.length) : phoneValue;

  return (
    <div>
      <label className="block text-base font-bold text-gray-700 mb-1">
        Phone Number <span className="text-red-500">*</span>
      </label>
      <div className="flex rounded-md w-full">
        <Dropdown
          open={countryOpen}
          onClose={handleClose}
          className="relative shrink-0"
          trigger={
            <button
              type="button"
              onClick={handleToggle}
              className="flex items-center justify-between gap-1.5 px-2.5 border border-r-0 border-gray-200 rounded-l-md text-sm bg-gray-50/50 hover:bg-gray-100 transition-colors h-full min-h-9.5 shrink-0 w-30"
            >
              <div className="flex gap-4 items-center">
                <Image
                src={selectedCountry.flagSrc}
                alt={selectedCountry.name}
                width={20}
                height={8}
                className="object-cover shrink-0"
              />
              {selectedCountry.code}
              </div>
              <ChevronDown size={13} className="text-gray-500" />
            </button>
          }
          content={
            <div className="w-full max-w-100 bg-white border border-gray-200! rounded-md  z-50">
              <div className="flex items-center px-2.5 border-b border-gray-100 bg-gray-50/50">
                <Search size={14} className="text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  className="w-full py-2.5 bg-transparent text-base outline-none placeholder:text-gray-400"
                />
              </div>
              <div className="max-h-48 overflow-y-auto p-1 text-base">
                {filteredCountries.length === 0 ? (
                  <div className="py-4 text-center text-gray-500">No country found.</div>
                ) : (
                  filteredCountries.map((country) => (
                    <div
                      key={country.flagKey}
                      onClick={() => handleCountrySelect(country)}
                      className={`flex items-center gap-2 px-2 py-1.5 cursor-pointer transition-colors rounded-sm ${
                        selectedCountry.flagKey === country.flagKey
                          ? "bg-blue-50 font-medium text-blue-900"
                          : "hover:bg-gray-100/60"
                      }`}
                    >
                      <Image src={country.flagSrc} alt={country.name} width={25} height={12} />
                      <span className="truncate">({country.code})</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          }
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={localValue}
          onChange={(e) => onPhoneChange(formatPhone(e.target.value, selectedCountry))}
          className="flex-1 min-w-0 px-3 py-2 text-base border border-gray-200 rounded-r-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors placeholder:text-gray-400"
        />
      </div>
      {error && <p className="mt-0.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default memo(CountrySelector);
