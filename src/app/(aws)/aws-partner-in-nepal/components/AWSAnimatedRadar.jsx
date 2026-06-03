"use client";
import React from "react";
import "../index.css";

export default function AWSAnimatedRadar() {
  return (
    <section className="radar-view-section">
      <div className="radar-stage-container">
        {/* --- 3D PERSPECTIVE LAYOUT STAGE --- */}
        <div className="radar-perspective-floor">
          <div className="radar-transform-matrix">
            {/* The Actual Circular SVG Layout Trace */}
            <CircleSVG />

            {/* --- THE ROTATING SYSTEM CONTAINER --- */}
            <div className="radar-orbit-rotation-track">
              {/* Card 1: Lambda */}
              <div className="orbit-node pos-node-1">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo1.webp" alt="AWS Lambda" />
                </div>
              </div>

              {/* Card 2: Cloud Security / WAF */}
              <div className="orbit-node pos-node-2">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo2.webp" alt="AWS Security" />
                </div>
              </div>

              {/* Card 3: App Integration */}
              <div className="orbit-node pos-node-3">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo3.webp" alt="AWS Integration" />
                </div>
              </div>

              {/* Card 4: Systems Manager */}
              <div className="orbit-node pos-node-4">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo4.webp" alt="AWS Systems Manager" />
                </div>
              </div>

              {/* Card 5: Auto Scaling / VPC */}
              <div className="orbit-node pos-node-5">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo5.webp" alt="AWS Auto Scaling" />
                </div>
              </div>

              {/* Card 6: EC2 / Batch (With Tooltip Badge) */}
              <div className="orbit-node pos-node-6 z-20">
                <div className="card-billboard">
                  <div className="badge-tooltip-bubble">E3 Batch</div>
                  <img src="/revamp/aws/logo6.webp" alt="AWS Batch" />
                </div>
              </div>

              {/* Card 7: S3 Bucket */}
              <div className="orbit-node pos-node-7 z-20">
                <div className="card-billboard">
                  <img src="/revamp/aws/logo7.webp" alt="AWS S3" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- STATIC CENTERPIECE OVERLAY --- */}
        {/* Mounted outside the rotating track to remain stationary and legible */}
        <div className="radar-static-centerpiece">
          <div className="aws-core-hub w-35 h-20">
            <img
              src="/revamp/aws/AWS-cloud-logo.webp"
              alt="AWS Cloud Platform"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const CircleSVG = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 1036 1036"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <g style={{ isolation: "isolate" }}>
        <g id="Layer_1">
          <g>
            <g>
              <path
                fill="#fa8432"
                strokeWidth="0"
                transform="scale(0.96)"
                d="M518,2c69.66,0,137.24,13.64,200.85,40.55,61.44,25.99,116.63,63.19,164.02,110.58,47.39,47.39,84.6,102.57,110.58,164.02,26.91,63.61,40.55,131.19,40.55,200.85s-13.64,137.24-40.55,200.85c-25.99,61.44-63.19,116.63-110.58,164.02-47.39,47.39-102.57,84.6-164.02,110.58-63.61,26.91-131.19,40.55-200.85,40.55s-137.24-13.64-200.85-40.55c-61.44-25.99-116.63-63.19-164.02-110.58-47.39-47.39-84.6-102.57-110.58-164.02C15.64,655.24,2,587.66,2,518s13.64-137.24,40.55-200.85c25.99-61.44,63.19-116.63,110.58-164.02,47.39-47.39,102.57-84.6,164.02-110.58C380.76,15.64,448.34,2,518,2M518,0C231.92,0,0,231.92,0,518s231.92,518,518,518,518-231.92,518-518S804.08,0,518,0h0Z"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
