"use client";

import { MessageCircle } from "lucide-react";
import React, { useState } from "react";

const Chatwoot = () => {
  const [isChatLoaded, setIsChatLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadChatwoot = () => {
    if (isChatLoaded || isLoading) return;

    setIsLoading(true);

    window.chatwootSettings = {
      position: "right",
      type: "expanded_bubble",
      launcherTitle: "Chat with us",
    };

    (function (d, t) {
      const BASE_URL = "https://chat.nestnepal.com";
      const g = d.createElement(t);
      const s = d.getElementsByTagName(t)[0];
      g.src = BASE_URL + "/packs/js/sdk.js";
      g.defer = true;
      g.async = true;
      s.parentNode.insertBefore(g, s);
      g.onload = function () {
        window.chatwootSDK.run({
          websiteToken: "4XtyhyB3iqQd4VMdKRu4vidM",
          baseUrl: BASE_URL,
        });

        const checkChatwoot = setInterval(() => {
          if (window.$chatwoot && window.$chatwoot.hasLoaded) {
            clearInterval(checkChatwoot);
            setIsChatLoaded(true);
            setIsLoading(false);

            window.$chatwoot.toggle();
          }
        }, 500);
      };
    })(document, "script");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isChatLoaded && (
        <>
          {isLoading ? (
            <div
              className="flex items-center justify-center bg-black text-white px-5 py-3 rounded-full shadow-lg w-36"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, Arial, sans-serif",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              <span>Loading...</span>
            </div>
          ) : (
            <button
              onClick={loadChatwoot}
              className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-full hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)_!important] transition-all cursor-pointer"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen-Sans, Ubuntu, Cantarell, Helvetica Neue, Arial, sans-serif",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              <MessageCircle fill="#fff" className="w-5 h-5 -scale-x-100" />
              Chat with us
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Chatwoot;
