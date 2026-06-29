"use client";

import { useEffect } from "react";

const PixelAnalytics = () => {
  useEffect(() => {
    if (window.fbq) return;

    const f = window;
    const n = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];

    const t = document.createElement("script");
    t.async = true;
    t.src = "https://connect.facebook.net/en_US/fbevents.js";
    const s = document.getElementsByTagName("script")[0];
    s.parentNode.insertBefore(t, s);

    window.fbq("init", "852246647048985");
    window.fbq("track", "PageView");
  }, []);

  return null;
};

export default PixelAnalytics;
