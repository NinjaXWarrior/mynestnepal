"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";

const BASE_URL   = "https://chat.nestnepal.com";
const CHAT_TOKEN = "4XtyhyB3iqQd4VMdKRu4vidM";

const Chatwoot = () => {
  const [isChatLoaded, setIsChatLoaded] = useState(false);
  const [isLoading, setIsLoading]       = useState(false);

  const loadChatwoot = () => {
    // Already loaded (by this component or e.g. ContactPlan)
    if (window.$chatwoot && typeof window.$chatwoot.toggle === "function") {
      setIsChatLoaded(true);
      window.$chatwoot.toggle();
      return;
    }

    if (isLoading) return;
    setIsLoading(true);

    window.chatwootSettings = {
      position: "right",
      type: "standard",
      launcherTitle: "Chat with us",
    };

    let opened = false;
    let poll;

    const openChat = () => {
      if (opened) return;
      opened = true;
      if (poll) clearInterval(poll);
      window.removeEventListener("chatwoot:ready", openChat);
      setIsChatLoaded(true);
      setIsLoading(false);
      window.$chatwoot.toggle();
    };

    // Event-based trigger (fires when widget iframe is fully ready)
    window.addEventListener("chatwoot:ready", openChat);

    const g = document.createElement("script");
    const s = document.getElementsByTagName("script")[0];
    g.src   = `${BASE_URL}/packs/js/sdk.js`;
    g.defer = true;
    g.async = true;

    g.onerror = () => {
      setIsLoading(false);
      window.removeEventListener("chatwoot:ready", openChat);
    };

    s.parentNode.insertBefore(g, s);

    g.onload = () => {
      if (!window.chatwootSDK) { setIsLoading(false); return; }
      window.chatwootSDK.run({ websiteToken: CHAT_TOKEN, baseUrl: BASE_URL });

      // Polling fallback in case chatwoot:ready already fired or is unreliable
      poll = setInterval(() => {
        if (window.$chatwoot && typeof window.$chatwoot.toggle === "function") {
          openChat();
        }
      }, 300);
    };
  };

  if (isChatLoaded) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isLoading ? (
        <div
          className="flex items-center justify-center bg-black text-white px-5 py-3 rounded-full shadow-lg w-36"
          style={{ fontFamily: "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif", fontSize: "16px", fontWeight: "500" }}
        >
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          <span>Loading...</span>
        </div>
      ) : (
        <button
          onClick={loadChatwoot}
          className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-full hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)_!important] transition-all cursor-pointer"
          style={{ fontFamily: "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif", fontSize: "16px", fontWeight: "500" }}
        >
          <MessageCircle fill="#fff" className="w-5 h-5 -scale-x-100" />
          Chat with us
        </button>
      )}
    </div>
  );
};

export default Chatwoot;
