"use client";

import { memo, useMemo, useState, useCallback } from "react";
import { ChevronDown, Check, Search, X } from "lucide-react";
import Dropdown from "./Dropdown";
import { PRODUCTS } from "../appointmentModal";

function ProductSelector({ selectedProducts, onToggle, onRemove, error }) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery],
  );

  const handleToggle = useCallback((product) => {
    onToggle(product);
    setSearchQuery("");
  }, [onToggle]);

  const handleClose = useCallback(() => setPopoverOpen(false), []);

  return (
    <div>
      <label className="block text-base font-bold text-gray-700 mb-1">
        Service Type <span className="text-red-500">*</span>
      </label>
      <Dropdown
        open={popoverOpen}
        onClose={handleClose}
        trigger={
          <button
            type="button"
            onClick={() => setPopoverOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-[#E8E8EE]/5 text-left text-sm text-gray-700 font-medium"
          >
            <span className={selectedProducts.length ? "text-gray-800 flex gap-1.5 flex-wrap" : "text-gray-500"}>
              {selectedProducts.length ? (
                selectedProducts.map((p) => (
                  <span
                    key={p}
                    className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                  >
                    {p}
                    <X
                      size={11}
                      onClick={(e) => { e.stopPropagation(); onRemove(p); }}
                      className="hover:text-red-500 cursor-pointer"
                    />
                  </span>
                ))
              ) : (
                "Select a service type"
              )}
            </span>
            <ChevronDown size={16} className="text-gray-500 shrink-0 ml-2" />
          </button>
        }
        content={
          <div className="w-full bg-white border border-gray-200 rounded-md shadow-xl z-50">
            <div className="flex items-center px-3 border-b border-gray-100">
              <Search size={14} className="text-gray-400 mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 bg-transparent  outline-none placeholder:text-gray-400"
              />
            </div>
            <div className="max-h-40 overflow-y-auto p-1 text-base">
              {filteredProducts.length === 0 ? (
                <div className="py-4 text-center text-gray-500">No product found.</div>
              ) : (
                filteredProducts.map((product) => {
                  const selected = selectedProducts.includes(product);
                  return (
                    <div
                      key={product}
                      onClick={() => handleToggle(product)}
                      className={`flex items-center justify-between px-2 py-2 rounded-sm cursor-pointer transition-colors ${
                        selected ? "bg-blue-50 font-medium text-blue-900" : "hover:bg-gray-100/50"
                      }`}
                    >
                      {product}
                      {selected && <Check size={14} className="text-blue-600" />}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        }
      />
      {error && <p className="mt-0.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default memo(ProductSelector);
