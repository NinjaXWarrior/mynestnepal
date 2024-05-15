import React from "react";

const Benefits = () => {
  return (
    <div className="container w-full mt-14 mb-16 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] bg-[#F2F2F2] text-center border-collapse">
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x-2 divide-y-2">
          <h2 className="text-[48px] font-[700] col-span-2 md:col-span-3 bg-white pb-6">
            Benefits of Web Hosting
          </h2>

          <div className="py-5 px-1">Reliable Uptime</div>
          <div className="py-5 px-1">Scalability</div>
          <div className="py-5 px-1">Technical Support</div>

          <div className="py-5 px-1">Backup and restore</div>
          <div className="py-5 px-1">Improved website performance</div>
          <div className="py-5 px-1">Enhanced web security</div>

          <div className="py-5 px-1">Email Management</div>
          <div className="py-5 px-1">Domain registration</div>
          <div className="py-5 px-1">FTP access</div>

          <div className="py-5 px-1">Database Management</div>
          <div className="py-5 px-1">Content management system</div>
          <div className="py-5 px-1">Cost-effective options</div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
