"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useQuoteForm } from "./modal/useQuoteForm";
import ModalInfoPane from "./modal/ModalInfoPane";
import QuoteForm from "./modal/QuoteForm";
import StatusModal from "./modal/StatusModal";

export default function Modal({ isOpen, onClose }) {
  const form = useQuoteForm({ onClose });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const applyChatwootVisibility = () => {
      const chatwoot = window.$chatwoot;
      if (chatwoot?.setSettings) {
        chatwoot.setSettings({ hideMessageBubble: isOpen });
      } else {
        window.chatwootSettings = { ...(window.chatwootSettings ?? {}), hideMessageBubble: isOpen };
      }
      if (chatwoot?.toggleBubbleVisibility) chatwoot.toggleBubbleVisibility(isOpen ? "hide" : "show");
      if (isOpen) chatwoot?.toggle?.("close");
    };

    window.addEventListener("chatwoot:ready", applyChatwootVisibility);
    applyChatwootVisibility();
    document.body.classList.toggle("chatwoot-hidden", isOpen);

    return () => {
      window.removeEventListener("chatwoot:ready", applyChatwootVisibility);
      document.body.classList.remove("chatwoot-hidden");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  if (!isOpen && !form.statusModal.open) return null;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6 md:p-10">
         <div className="overflow-hidden rounded-2xl">
           <div className="relative w-full max-w-7xl  bg-[#0B2F95] rounded-2xl p-4 sm:p-6 md:p-12 xl:p-12 max-h-[95vh] overflow-y-auto shadow-2xl">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-1.5 bg-blue-600/40 hover:bg-blue-600/80 rounded-full text-white transition-all cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
              <ModalInfoPane />
              <QuoteForm {...form} />
            </div>
          </div>
         </div>
        </div>
      )}

      <StatusModal
        open={form.statusModal.open}
        type={form.statusModal.type}
        message={form.statusModal.message}
        onClose={form.closeStatusModal}
      />
    </>
  );
}
