"use client"
import React, { useState, useEffect, useRef } from 'react';

// Isolated Service Card Component to track individual scroll entry points
function ServiceCard({ item, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once it animates in, we can stop observing it
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      {
        rootMargin: '0px 0px -50px 0px', // Triggers slightly before entry for smoother UX
        threshold: 0.15,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col items-center justify-center sm:justify-start text-center sm:text-left sm:items-start space-y-4 transition-all duration-700 ease-out transform ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
        }`}
      // Staggers the initial items slightly if they appear in the viewport simultaneously
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
    >
      {/* Icon Container */}
      <div className="w-12 h-12 bg-[#F0F4F9] rounded-xl flex items-center justify-center shadow-sm">
        {item.icon}
      </div>

      {/* Service Title */}
      <div className="pt-1">
        <h3 className="text-lg md:text-[20px] font-bold text-[#131619] tracking-tight leading-snug">
          {item.title}
        </h3>
      </div>

      {/* Description Text Body */}
      <p className="text-[#525A65] text-[14px] md:text-[15px] leading-relaxed font-normal max-w-sm">
        {item.description}
      </p>
    </div>
  );
}

export default function ZoomServicesSection() {
  const [showAll, setShowAll] = useState(false);

  const services = [
    {
      title: "Live Chat",
      description: "Resolve user questions fast and coordinate team communication using direct, real-time messaging on any device.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5261)">
            <mask id="mask0_57024_5261" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5261)">
              <path d="M15.125 15.9C15.125 17.06 14.201 18 13.062 18H4.126C1.847 18 0 16.12 0 13.8V6.1C0 4.94 0.923 4 2.063 4H11C13.278 4 15.125 5.88 15.125 8.2V15.9ZM20.35 5.26L17.325 7.57C17.0677 7.76785 16.8594 8.02232 16.7163 8.31367C16.5733 8.60502 16.4992 8.92542 16.5 9.25V12.75C16.5 13.41 16.806 14.033 17.325 14.43L20.35 16.74C21.03 17.259 22 16.765 22 15.9V6.1C22 5.235 21.03 4.74 20.35 5.26Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5261">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: " Automated Captioning",
      description: "Enable automatic, real-time captioning during active video sessions to improve meeting accessibility easily.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5272)">
            <mask id="mask0_57024_5272" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5272)">
              <path d="M12.375 0H2.75C2.02065 0 1.32118 0.289731 0.805456 0.805456C0.289731 1.32118 0 2.02065 0 2.75L0 8.25C0 8.97935 0.289731 9.67882 0.805456 10.1945C1.32118 10.7103 2.02065 11 2.75 11V13.749C2.75 14.361 3.49 14.668 3.924 14.235L6.554 11.605C6.7455 11.4132 6.97293 11.2611 7.22328 11.1573C7.47362 11.0535 7.74198 11 8.013 11H12.375C13.1043 11 13.8038 10.7103 14.3195 10.1945C14.8353 9.67882 15.125 8.97935 15.125 8.25V2.75C15.125 2.02065 14.8353 1.32118 14.3195 0.805456C13.8038 0.289731 13.1043 0 12.375 0ZM22 10.313V15.813C22 16.5423 21.7103 17.2418 21.1945 17.7575C20.6788 18.2733 19.9793 18.563 19.25 18.563V21.311C19.25 21.924 18.51 22.231 18.076 21.797L15.446 19.167C15.2545 18.9752 15.0271 18.8231 14.7767 18.7193C14.5264 18.6155 14.258 18.562 13.987 18.562H9.625C8.89565 18.562 8.19618 18.2723 7.68046 17.7565C7.16473 17.2408 6.875 16.5413 6.875 15.812V13.832C6.87487 13.6407 6.91243 13.4513 6.98554 13.2745C7.05866 13.0977 7.16588 12.9371 7.3011 12.8018C7.43631 12.6665 7.59687 12.5592 7.77358 12.4859C7.9503 12.4127 8.13971 12.375 8.331 12.375H12.375C12.9167 12.375 13.4531 12.2683 13.9536 12.061C14.454 11.8537 14.9088 11.5499 15.2918 11.1668C15.6749 10.7838 15.9787 10.329 16.186 9.82857C16.3933 9.3281 16.5 8.7917 16.5 8.25V7.563H19.25C19.9793 7.563 20.6788 7.85273 21.1945 8.36846C21.7103 8.88418 22 9.58365 22 10.313Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5272">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Video Management",
      description: "Centralize, brand, and track all your corporate video files securely to manage your organizational assets now.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5283)">
            <mask id="mask0_57024_5283" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5283)">
              <path d="M22 15.813V17.875C21.999 18.9641 21.5674 20.0086 20.7993 20.7808C20.0313 21.553 18.9891 21.9901 17.9 21.997V22L17.88 21.999L17.87 22V21.998C8.00701 21.981 0.0150065 14.003 6.48476e-06 4.155C-0.00399352 1.871 1.84301 7.27338e-07 4.13001 7.27338e-07H6.19601C6.5574 -0.000262012 6.91532 0.0706604 7.2493 0.208719C7.58329 0.346777 7.88682 0.549267 8.14255 0.804628C8.39828 1.05999 8.60121 1.36322 8.73976 1.69701C8.8783 2.0308 8.94974 2.3886 8.95001 2.75V4.36C8.95001 5.09 8.66001 5.79 8.14301 6.306L6.70001 7.748C6.40901 8.038 6.30501 8.48 6.46301 8.859C7.72018 11.8775 10.1184 14.2776 13.136 15.537C13.516 15.695 13.96 15.592 14.251 15.301L15.686 13.868C16.2026 13.352 16.9029 13.0622 17.633 13.062H19.247C19.6084 13.0619 19.9663 13.1329 20.3002 13.2711C20.6342 13.4093 20.9376 13.6119 21.1933 13.8673C21.4489 14.1228 21.6517 14.4261 21.7901 14.7599C21.9286 15.0938 21.9999 15.4516 22 15.813Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5283">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Notes",
      description: "Create, format, and share clean text documents during your meetings without switching out of your active app.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5294)">
            <mask id="mask0_57024_5294" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5294)">
              <path d="M22 7.51702V8.08603L13.266 14.866C12.618 15.3698 11.8207 15.6432 11 15.6432C10.1793 15.6432 9.38195 15.3698 8.734 14.866L0 8.08603V7.51702C0 5.11702 1.97 3.17202 4.4 3.17202H4.767V6.06802C4.767 7.26802 5.751 8.24102 6.967 8.24102C8.182 8.24102 9.167 7.26802 9.167 6.06802V3.17202H12.833V6.06802C12.833 7.26802 13.818 8.24102 15.033 8.24102C16.249 8.24102 17.233 7.26802 17.233 6.06802V3.17202H17.6C20.03 3.17202 22 5.11702 22 7.51702ZM11 17.092C9.85069 17.0928 8.73402 16.7099 7.827 16.004L0 9.92803V17.655C0 20.055 1.97 22 4.4 22H17.6C20.03 22 22 20.055 22 17.655V9.92803L14.172 16.004C13.2651 16.7093 12.1489 17.0922 11 17.092ZM15.033 6.79202C15.1288 6.79282 15.2238 6.7747 15.3125 6.73872C15.4013 6.70274 15.4821 6.6496 15.5502 6.58234C15.6184 6.51509 15.6727 6.43504 15.7099 6.34678C15.7471 6.25852 15.7665 6.1638 15.767 6.06802V1.72402C15.767 1.32402 15.439 1.00002 15.033 1.00002C14.9373 0.999366 14.8424 1.01758 14.7538 1.05362C14.6652 1.08966 14.5845 1.14282 14.5164 1.21006C14.4483 1.27731 14.3942 1.35731 14.357 1.4455C14.3199 1.53369 14.3005 1.62834 14.3 1.72402V6.06802C14.3 6.46802 14.628 6.79202 15.033 6.79202ZM6.967 6.79202C7.06269 6.79268 7.15756 6.77447 7.24621 6.73843C7.33485 6.70239 7.41552 6.64923 7.48359 6.58199C7.55167 6.51474 7.60583 6.43474 7.64296 6.34655C7.68009 6.25836 7.69948 6.16371 7.7 6.06802V1.72402C7.7 1.32402 7.372 1.00002 6.967 1.00002C6.87123 0.999234 6.77624 1.01735 6.68749 1.05333C6.59873 1.08931 6.51794 1.14245 6.44976 1.20971C6.38157 1.27696 6.32733 1.35701 6.29013 1.44527C6.25294 1.53352 6.23352 1.62825 6.233 1.72402V6.06802C6.233 6.46802 6.561 6.79202 6.967 6.79202Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5294">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Mail & Calendar ",
      description: "Sync your company email and calendar into one single view to easily manage your schedules and daily tasks now.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5305)">
            <mask id="mask0_57024_5305" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5305)">
              <path d="M14.7 9.625C11.22 9.625 8.4 12.395 8.4 15.813C8.4 19.23 11.22 22 14.7 22C18.18 22 21 19.23 21 15.813C21 12.395 18.18 9.625 14.7 9.625ZM17.174 18.244C17.042 18.3731 16.8646 18.4453 16.68 18.445C16.495 18.4456 16.3172 18.3734 16.185 18.244L14.205 16.298C14.1402 16.2347 14.0887 16.1591 14.0535 16.0757C14.0183 15.9922 14.0001 15.9026 14 15.812V12.375C14 11.995 14.313 11.687 14.7 11.687C15.087 11.687 15.4 11.995 15.4 12.375V15.527L17.174 17.272C17.2388 17.3353 17.2903 17.4108 17.3255 17.4943C17.3607 17.5778 17.3788 17.6674 17.3788 17.758C17.3788 17.8486 17.3607 17.9382 17.3255 18.0217C17.2903 18.1052 17.2388 18.1807 17.174 18.244ZM14.35 5.5C14.2588 5.50092 14.1684 5.48385 14.0838 5.44975C13.9992 5.41564 13.9222 5.36519 13.8572 5.30128C13.7922 5.23737 13.7404 5.16125 13.7049 5.07729C13.6693 4.99333 13.6507 4.90318 13.65 4.812V0.687C13.65 0.307 13.963 0 14.35 0C14.737 0 15.05 0.307 15.05 0.687V4.812C15.05 5.192 14.737 5.5 14.35 5.5ZM6.65 5.5C6.55883 5.50092 6.46837 5.48385 6.3838 5.44975C6.29924 5.41564 6.22224 5.36519 6.15721 5.30128C6.09218 5.23737 6.04041 5.16125 6.00485 5.07729C5.96929 4.99333 5.95065 4.90318 5.95 4.812V0.687C5.95 0.307 6.263 0 6.65 0C7.037 0 7.35 0.307 7.35 0.687V4.812C7.35 5.192 7.037 5.5 6.65 5.5ZM16.8 2.063H16.45V4.813C16.45 5.951 15.51 6.875 14.35 6.875C13.19 6.875 12.25 5.951 12.25 4.812V2.063H8.75V4.813C8.75 5.951 7.81 6.875 6.65 6.875C5.49 6.875 4.55 5.951 4.55 4.812V2.063H4.2C1.88 2.063 0 3.91 0 6.188V17.188C0 19.466 1.88 21.313 4.2 21.313H8.143C8.53 21.313 8.843 21.005 8.843 20.625C8.84222 20.5339 8.82349 20.4438 8.78788 20.3599C8.75228 20.276 8.7005 20.1999 8.6355 20.136C8.5705 20.0721 8.49355 20.0217 8.40904 19.9875C8.32454 19.9534 8.23414 19.9362 8.143 19.937H4.2C2.654 19.937 1.4 18.706 1.4 17.187V11C1.4 9.481 2.654 8.25 4.2 8.25H16.8C17.834 8.25 18.729 8.807 19.212 9.627C19.27 9.725 19.352 9.807 19.442 9.877L19.462 9.891C20.084 10.374 21 9.929 21 9.151V6.187C21 3.909 19.12 2.063 16.8 2.063Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5305">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Visitor Management",
      description: "Simplify office guest check-ins, print secure digital badges, and notify employees about mail arrivals.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5316)">
            <mask id="mask0_57024_5316" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5316)">
              <mask id="mask1_57024_5316" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
                <path d="M0 0H22V22H0V0Z" fill="white" />
              </mask>
              <g mask="url(#mask1_57024_5316)">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.8404 6.29688C19.2523 6.29674 19.6602 6.37776 20.0408 6.5353C20.4214 6.69284 20.7673 6.92382 21.0586 7.21503C21.3499 7.50625 21.581 7.85201 21.7386 8.23255C21.8963 8.61309 21.9774 9.02097 21.9774 9.43288V18.8409C21.9774 19.0509 21.9544 19.2549 21.9154 19.4519C21.9094 19.4879 21.8994 19.5219 21.8914 19.5569C21.8769 19.6217 21.8602 19.6861 21.8414 19.7499L21.8044 19.8569C21.7844 19.9149 21.7644 19.9739 21.7414 20.0309C21.7273 20.0651 21.712 20.0988 21.6954 20.1319C21.6534 20.2268 21.6067 20.3196 21.5554 20.4099C21.5284 20.4559 21.4994 20.4999 21.4704 20.5439C21.3932 20.6626 21.3083 20.7761 21.2164 20.8839C21.0882 21.0338 20.9459 21.1711 20.7914 21.2939C20.7504 21.3269 20.7064 21.3569 20.6634 21.3879L20.5544 21.4649C20.4715 21.5191 20.3861 21.5695 20.2984 21.6159C20.2544 21.6399 20.2084 21.6599 20.1644 21.6809C20.0789 21.721 19.9914 21.7571 19.9024 21.7889C19.8524 21.8069 19.8024 21.8259 19.7504 21.8409C19.6771 21.8625 19.6031 21.8815 19.5284 21.8979L19.4684 21.9129C19.2618 21.9558 19.0514 21.9775 18.8404 21.9779H3.16044L2.84044 21.9609C2.74211 21.9506 2.64433 21.9355 2.54744 21.9159C2.50744 21.9079 2.46744 21.8959 2.42744 21.8869C2.37544 21.8749 2.32244 21.8629 2.27044 21.8469C2.22644 21.8349 2.18344 21.8199 2.14044 21.8049C1.9972 21.756 1.85782 21.6965 1.72344 21.6269L1.61944 21.5719C1.56963 21.5432 1.52061 21.5132 1.47244 21.4819C1.43944 21.4599 1.40644 21.4409 1.37444 21.4189C1.33444 21.3909 1.29544 21.3589 1.25644 21.3289C1.03263 21.1577 0.832847 20.9573 0.662437 20.7329C0.642437 20.7069 0.621437 20.6829 0.602437 20.6559L0.559438 20.5949L0.518438 20.5269C0.487438 20.4789 0.456438 20.4309 0.428438 20.3799C0.408438 20.3459 0.391438 20.3109 0.372438 20.2759C0.303455 20.1417 0.2443 20.0026 0.195437 19.8599C0.180437 19.8169 0.165437 19.7739 0.152437 19.7299C0.137437 19.6779 0.125438 19.6249 0.112438 19.5719C0.102438 19.5319 0.0914375 19.4919 0.0834375 19.4519C0.0645766 19.3559 0.0502275 19.2592 0.0404375 19.1619L0.0234375 18.8419V9.43088C0.0239678 8.59933 0.354738 7.80204 0.943011 7.21433C1.53128 6.62662 2.32889 6.29661 3.16044 6.29688H18.8404ZM9.38644 10.1139C9.23123 10.0268 9.05598 9.98178 8.87803 9.98324C8.70007 9.98471 8.52559 10.0326 8.37183 10.1222C8.21808 10.2118 8.09039 10.34 8.0014 10.4941C7.9124 10.6482 7.86519 10.8229 7.86444 11.0009V17.2729C7.86444 18.0509 8.70544 18.5409 9.38644 18.1599L14.9204 14.9209C15.0783 14.8329 15.2098 14.7043 15.3013 14.5484C15.3929 14.3926 15.4411 14.2151 15.4411 14.0344C15.4411 13.8536 15.3929 13.6762 15.3013 13.5203C15.2098 13.3645 15.0783 13.2359 14.9204 13.1479L9.38644 10.1139Z" fill="#0B5CFF" />
                <path d="M17.7333 3.16044C18.5363 3.16044 19.3103 3.43944 19.9263 3.94444L20.1803 4.17444L20.2813 4.29644C20.3804 4.44734 20.4244 4.62777 20.4059 4.80732C20.3875 4.98688 20.3078 5.1546 20.1801 5.28223C20.0525 5.40987 19.8848 5.48962 19.7052 5.50805C19.5257 5.52648 19.3452 5.48248 19.1943 5.38344L19.0713 5.28244L18.9313 5.15644C18.5933 4.87984 18.1701 4.72863 17.7333 4.72844H4.26933C3.76733 4.72844 3.28633 4.92744 2.93133 5.28244C2.78427 5.42963 2.58476 5.51238 2.37669 5.51247C2.16861 5.51257 1.96903 5.43 1.82183 5.28294C1.67464 5.13587 1.59189 4.93636 1.5918 4.72829C1.5917 4.52022 1.67427 4.32063 1.82133 4.17344C2.14286 3.8521 2.52453 3.59724 2.94457 3.42343C3.3646 3.24962 3.81476 3.16025 4.26933 3.16044H17.7333ZM16.5063 0.0404375C17.1863 0.107438 17.8303 0.375437 18.3583 0.807437L18.6123 1.03744L18.7123 1.16044C18.8109 1.31127 18.8547 1.49143 18.8361 1.67068C18.8176 1.84993 18.738 2.01735 18.6106 2.14483C18.4833 2.27231 18.3159 2.35209 18.1367 2.37078C17.9575 2.38946 17.7773 2.34591 17.6263 2.24744L17.5033 2.14644L17.3633 2.02044C17.0751 1.78392 16.7233 1.63781 16.3523 1.60044L16.1653 1.59144H5.83733C5.33533 1.59144 4.85433 1.79144 4.49933 2.14644C4.35227 2.2935 4.15281 2.37612 3.94483 2.37612C3.73685 2.37612 3.53739 2.2935 3.39033 2.14644C3.24327 1.99937 3.16065 1.79992 3.16065 1.59194C3.16065 1.38396 3.24327 1.1845 3.39033 1.03744C3.71162 0.715991 4.0931 0.460993 4.51296 0.287008C4.93282 0.113023 5.38285 0.023461 5.83733 0.0234375H16.1653L16.5063 0.0404375Z" fill="#0B5CFF" />
              </g>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5316">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: " Clips",
      description: "Record and share short video messages with colleagues to explain tasks without hosting long visual meetings.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5261)">
            <mask id="mask0_57024_5261" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5261)">
              <path d="M15.125 15.9C15.125 17.06 14.201 18 13.062 18H4.126C1.847 18 0 16.12 0 13.8V6.1C0 4.94 0.923 4 2.063 4H11C13.278 4 15.125 5.88 15.125 8.2V15.9ZM20.35 5.26L17.325 7.57C17.0677 7.76785 16.8594 8.02232 16.7163 8.31367C16.5733 8.60502 16.4992 8.92542 16.5 9.25V12.75C16.5 13.41 16.806 14.033 17.325 14.43L20.35 16.74C21.03 17.259 22 16.765 22 15.9V6.1C22 5.235 21.03 4.74 20.35 5.26Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5261">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Workspace Reservation",
      description: "Book empty desks, reserve private conference rooms, and view interactive office floor maps directly online.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5272)">
            <mask id="mask0_57024_5272" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5272)">
              <path d="M12.375 0H2.75C2.02065 0 1.32118 0.289731 0.805456 0.805456C0.289731 1.32118 0 2.02065 0 2.75L0 8.25C0 8.97935 0.289731 9.67882 0.805456 10.1945C1.32118 10.7103 2.02065 11 2.75 11V13.749C2.75 14.361 3.49 14.668 3.924 14.235L6.554 11.605C6.7455 11.4132 6.97293 11.2611 7.22328 11.1573C7.47362 11.0535 7.74198 11 8.013 11H12.375C13.1043 11 13.8038 10.7103 14.3195 10.1945C14.8353 9.67882 15.125 8.97935 15.125 8.25V2.75C15.125 2.02065 14.8353 1.32118 14.3195 0.805456C13.8038 0.289731 13.1043 0 12.375 0ZM22 10.313V15.813C22 16.5423 21.7103 17.2418 21.1945 17.7575C20.6788 18.2733 19.9793 18.563 19.25 18.563V21.311C19.25 21.924 18.51 22.231 18.076 21.797L15.446 19.167C15.2545 18.9752 15.0271 18.8231 14.7767 18.7193C14.5264 18.6155 14.258 18.562 13.987 18.562H9.625C8.89565 18.562 8.19618 18.2723 7.68046 17.7565C7.16473 17.2408 6.875 16.5413 6.875 15.812V13.832C6.87487 13.6407 6.91243 13.4513 6.98554 13.2745C7.05866 13.0977 7.16588 12.9371 7.3011 12.8018C7.43631 12.6665 7.59687 12.5592 7.77358 12.4859C7.9503 12.4127 8.13971 12.375 8.331 12.375H12.375C12.9167 12.375 13.4531 12.2683 13.9536 12.061C14.454 11.8537 14.9088 11.5499 15.2918 11.1668C15.6749 10.7838 15.9787 10.329 16.186 9.82857C16.3933 9.3281 16.5 8.7917 16.5 8.25V7.563H19.25C19.9793 7.563 20.6788 7.85273 21.1945 8.36846C21.7103 8.88418 22 9.58365 22 10.313Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5272">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },
    {
      title: "Breakout Rooms",
      description: "Split large conference sessions into small, focused discussion rooms to encourage team brainstorming fast.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5283)">
            <mask id="mask0_57024_5283" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5283)">
              <path d="M22 15.813V17.875C21.999 18.9641 21.5674 20.0086 20.7993 20.7808C20.0313 21.553 18.9891 21.9901 17.9 21.997V22L17.88 21.999L17.87 22V21.998C8.00701 21.981 0.0150065 14.003 6.48476e-06 4.155C-0.00399352 1.871 1.84301 7.27338e-07 4.13001 7.27338e-07H6.19601C6.5574 -0.000262012 6.91532 0.0706604 7.2493 0.208719C7.58329 0.346777 7.88682 0.549267 8.14255 0.804628C8.39828 1.05999 8.60121 1.36322 8.73976 1.69701C8.8783 2.0308 8.94974 2.3886 8.95001 2.75V4.36C8.95001 5.09 8.66001 5.79 8.14301 6.306L6.70001 7.748C6.40901 8.038 6.30501 8.48 6.46301 8.859C7.72018 11.8775 10.1184 14.2776 13.136 15.537C13.516 15.695 13.96 15.592 14.251 15.301L15.686 13.868C16.2026 13.352 16.9029 13.0622 17.633 13.062H19.247C19.6084 13.0619 19.9663 13.1329 20.3002 13.2711C20.6342 13.4093 20.9376 13.6119 21.1933 13.8673C21.4489 14.1228 21.6517 14.4261 21.7901 14.7599C21.9286 15.0938 21.9999 15.4516 22 15.813Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5283">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },

    {
      title: "Canvas",
      description: "Collaborate on custom content layouts, charts, and diagrams built dynamically for modern group workflows.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5283)">
            <mask id="mask0_57024_5283" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5283)">
              <path d="M22 15.813V17.875C21.999 18.9641 21.5674 20.0086 20.7993 20.7808C20.0313 21.553 18.9891 21.9901 17.9 21.997V22L17.88 21.999L17.87 22V21.998C8.00701 21.981 0.0150065 14.003 6.48476e-06 4.155C-0.00399352 1.871 1.84301 7.27338e-07 4.13001 7.27338e-07H6.19601C6.5574 -0.000262012 6.91532 0.0706604 7.2493 0.208719C7.58329 0.346777 7.88682 0.549267 8.14255 0.804628C8.39828 1.05999 8.60121 1.36322 8.73976 1.69701C8.8783 2.0308 8.94974 2.3886 8.95001 2.75V4.36C8.95001 5.09 8.66001 5.79 8.14301 6.306L6.70001 7.748C6.40901 8.038 6.30501 8.48 6.46301 8.859C7.72018 11.8775 10.1184 14.2776 13.136 15.537C13.516 15.695 13.96 15.592 14.251 15.301L15.686 13.868C16.2026 13.352 16.9029 13.0622 17.633 13.062H19.247C19.6084 13.0619 19.9663 13.1329 20.3002 13.2711C20.6342 13.4093 20.9376 13.6119 21.1933 13.8673C21.4489 14.1228 21.6517 14.4261 21.7901 14.7599C21.9286 15.0938 21.9999 15.4516 22 15.813Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5283">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },

        {
      title: "Hub",
      description: "Organize and access all your recorded video sessions, playlists, and meeting transcripts from one secure hub",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5283)">
            <mask id="mask0_57024_5283" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5283)">
              <path d="M22 15.813V17.875C21.999 18.9641 21.5674 20.0086 20.7993 20.7808C20.0313 21.553 18.9891 21.9901 17.9 21.997V22L17.88 21.999L17.87 22V21.998C8.00701 21.981 0.0150065 14.003 6.48476e-06 4.155C-0.00399352 1.871 1.84301 7.27338e-07 4.13001 7.27338e-07H6.19601C6.5574 -0.000262012 6.91532 0.0706604 7.2493 0.208719C7.58329 0.346777 7.88682 0.549267 8.14255 0.804628C8.39828 1.05999 8.60121 1.36322 8.73976 1.69701C8.8783 2.0308 8.94974 2.3886 8.95001 2.75V4.36C8.95001 5.09 8.66001 5.79 8.14301 6.306L6.70001 7.748C6.40901 8.038 6.30501 8.48 6.46301 8.859C7.72018 11.8775 10.1184 14.2776 13.136 15.537C13.516 15.695 13.96 15.592 14.251 15.301L15.686 13.868C16.2026 13.352 16.9029 13.0622 17.633 13.062H19.247C19.6084 13.0619 19.9663 13.1329 20.3002 13.2711C20.6342 13.4093 20.9376 13.6119 21.1933 13.8673C21.4489 14.1228 21.6517 14.4261 21.7901 14.7599C21.9286 15.0938 21.9999 15.4516 22 15.813Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5283">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    },

        {
      title: "Essential Apps by Zoom",
      description: "Access your favorite third-party productivity tools directly inside active meeting windows for better work.",
      icon: (
        <svg width="30" height="30" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_57024_5283)">
            <mask id="mask0_57024_5283" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="22" height="22">
              <path d="M0 0H22V22H0V0Z" fill="white" />
            </mask>
            <g mask="url(#mask0_57024_5283)">
              <path d="M22 15.813V17.875C21.999 18.9641 21.5674 20.0086 20.7993 20.7808C20.0313 21.553 18.9891 21.9901 17.9 21.997V22L17.88 21.999L17.87 22V21.998C8.00701 21.981 0.0150065 14.003 6.48476e-06 4.155C-0.00399352 1.871 1.84301 7.27338e-07 4.13001 7.27338e-07H6.19601C6.5574 -0.000262012 6.91532 0.0706604 7.2493 0.208719C7.58329 0.346777 7.88682 0.549267 8.14255 0.804628C8.39828 1.05999 8.60121 1.36322 8.73976 1.69701C8.8783 2.0308 8.94974 2.3886 8.95001 2.75V4.36C8.95001 5.09 8.66001 5.79 8.14301 6.306L6.70001 7.748C6.40901 8.038 6.30501 8.48 6.46301 8.859C7.72018 11.8775 10.1184 14.2776 13.136 15.537C13.516 15.695 13.96 15.592 14.251 15.301L15.686 13.868C16.2026 13.352 16.9029 13.0622 17.633 13.062H19.247C19.6084 13.0619 19.9663 13.1329 20.3002 13.2711C20.6342 13.4093 20.9376 13.6119 21.1933 13.8673C21.4489 14.1228 21.6517 14.4261 21.7901 14.7599C21.9286 15.0938 21.9999 15.4516 22 15.813Z" fill="#0B5CFF" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_57024_5283">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      )
    }
  ];

  // Logic to compute visible elements based on showAll trigger mechanics
  const visibleServices = showAll ? services : services.slice(0, 9);

  return (
    <section id='services' className="bg-white py-10 pb-4 px-6 md:px-16 lg:px-24 select-none">
      <div className="container">

        {/* Header Title Section */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#131619] tracking-tight">
            Complete Workplace Tools for Daily Productivity 
          </h2>
        </div>

        {/* Dynamic Grid Layout Wrapper with explicit height limit transitions */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-16 relative transition-all duration-500 ease-in-out ${showAll ? 'max-h-[3000px]' : 'max-h-[1600px] md:max-h-[800px] lg:max-h-[620px] overflow-hidden'
            }`}
        >
          {visibleServices.map((item, index) => (
            <ServiceCard key={index} item={item} index={index} />
          ))}

          {/* Masking gradient layer used exclusively while structure remains truncated */}
          {!showAll && services.length > 6 && (
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />
          )}
        </div>

        {/* Trigger Button Controller */}
        {services.length > 6 && (
          <div className="mt-14 flex justify-center relative z-20">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 border border-[#2D8CFF] text-[#2D8CFF] bg-white rounded-lg text-sm font-semibold transition-all duration-300 hover:bg-[#2D8CFF] hover:text-white active:scale-95"
            >
              {showAll ? 'View Less' : 'View More'}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}