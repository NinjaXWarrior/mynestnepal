import React from "react";

const Survicate = () => {
  const SurvicateCode = () => {
    return {
      __html: `(function(w) {
        var s = document.createElement('script');
        s.src = 'https://survey.survicate.com/workspaces/25c6bac0e128896e6b3fb72aaa27397a/web_surveys.js';
        s.async = true;
        var e = document.getElementsByTagName('script')[0];
        e.parentNode.insertBefore(s, e);
      })(window);`,
    };
  };

  return (
    <script type="text/javascript" dangerouslySetInnerHTML={SurvicateCode()} defer/>
  );
};

export default Survicate;