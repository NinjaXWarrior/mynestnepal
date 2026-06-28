"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useQuoteForm } from "./modal/useQuoteForm";
import ModalInfoPane from "./modal/ModalInfoPane";
import QuoteForm from "./modal/QuoteForm";
import StatusModal from "./modal/StatusModal";

export default function Modal({ isOpen, onClose, onMigrateClick }) {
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
           <div className="relative w-full  max-w-7xl   rounded-2xl  max-h-[95vh] mih-h-[90vh] overflow-y-auto shadow-2xl">
            

            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden items-stretch w-full">
              <ModalInfoPane onMigrateClick={onMigrateClick} />
              <QuoteForm onClose={onClose} {...form} />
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
