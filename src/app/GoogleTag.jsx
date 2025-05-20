"use client"
import React, { useEffect } from "react";

const GoogleAnalytics = () => {
  useEffect(() => {
    // Load gtag.js script
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-S90KQ5CZVM";
    document.head.appendChild(script);

    // Inject inline gtag config
    const inlineScript = document.createElement("script");
    inlineScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-S90KQ5CZVM');
    `;
    document.head.appendChild(inlineScript);
  }, []);

  return null; // or return <></> or <div style={{ display: 'none' }}></div>
};

export default GoogleAnalytics;
