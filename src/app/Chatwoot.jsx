"use client";

import React from "react";

const Chatwoot = () => {
  window.chatwootSettings = {
    position: "right",
    type: "expanded_bubble",
    launcherTitle: "Chat with us",
  };
  (function (d, t) {
    var BASE_URL = "https://chat.nestnepal.com";
    var g = d.createElement(t),
      s = d.getElementsByTagName(t)[0];
    g.src = BASE_URL + "/packs/js/sdk.js";
    g.defer = true;
    g.async = true;
    s.parentNode.insertBefore(g, s);
    g.onload = function () {
      window.chatwootSDK.run({
        websiteToken: "4XtyhyB3iqQd4VMdKRu4vidM",
        baseUrl: BASE_URL,
      });
    };
  })(document, "script");
  return <div></div>;
};

export default Chatwoot;
