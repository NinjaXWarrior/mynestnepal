// Fixed SVG clipPath IDs (unique per instance) and JSX attribute names (fillRule, clipRule, clipPath)
const CartIcon = ({ uid }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath={`url(#cart-clip-${uid})`}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1 1.87695C0.447715 1.87695 0 2.32466 0 2.87695C0 3.42923 0.447715 3.87695 1 3.87695H2.56033C2.97877 3.87695 3.34469 4.15886 3.45143 4.56345L6.22613 15.0816C6.5645 16.3642 7.72454 17.2579 9.05107 17.2579H17.9962C18.5485 17.2579 18.9962 16.8102 18.9962 16.2579C18.9962 15.7056 18.5485 15.2579 17.9962 15.2579H9.05107C8.63263 15.2579 8.26671 14.976 8.15997 14.5714L7.94965 13.7741H17.5822C18.5795 13.7741 19.4765 13.1675 19.8478 12.242L21.7596 7.47716C22.4031 5.87328 21.2221 4.12695 19.494 4.12695H5.40469L5.38527 4.0533C5.0469 2.77065 3.88686 1.87695 2.56033 1.87695H1ZM5.9323 6.12695L7.42204 11.7741H17.5822C17.7625 11.7741 17.9246 11.6645 17.9917 11.4972L19.9034 6.73242C20.0197 6.44256 19.8063 6.12695 19.494 6.12695H5.9323ZM18.0834 20.3978C18.0834 21.3504 17.3111 22.1228 16.3584 22.1228C15.4058 22.1228 14.6334 21.3504 14.6334 20.3978C14.6334 19.4451 15.4058 18.6728 16.3584 18.6728C17.3111 18.6728 18.0834 19.4451 18.0834 20.3978ZM9.15253 22.1229C10.1052 22.1229 10.8775 21.3506 10.8775 20.3979C10.8775 19.4452 10.1052 18.6729 9.15253 18.6729C8.19984 18.6729 7.42753 19.4452 7.42753 20.3979C7.42753 21.3506 8.19984 22.1229 9.15253 22.1229Z"
        fill="#104594"
      />
    </g>
    <defs>
      <clipPath id={`cart-clip-${uid}`}>
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const EXTENSIONS = [
  { tld: "tech", save: "89%", original: "$63.99", price: "$6.99/yr" },
  { tld: "xyz",  save: "87%", original: "$8.99",  price: "$0.99/yr" },
  { tld: "shop", save: "97%", original: "$34.99", price: "$0.99/yr" },
];

const WhoisSidebar = ({ domain }) => {
  const domainBase = domain ? domain.split(".")[0] : "example";

  return (
    <div className="flex flex-col relative z-50 gap-8 w-full">

      
      {/* Suggestions Card */}
      <div>
        <h3 className="text-lg font-bold mb-1">Want similar domain name?</h3>
        <p className="text-base text-[#3B3D4A] mb-4">
          There are currently 3 available extensions.
        </p>
        <div className="border-[#DEDEE2] bg-white border rounded-2xl flex flex-col">
          {EXTENSIONS.map((ext, idx) => (
            <div
              key={ext.tld}
              className={`flex justify-between items-center p-5 ${idx < EXTENSIONS.length - 1 ? "border-b border-[#DEDEE2]" : ""}`}
            >
              <div className="w-full">
                <div className="font-semibold justify-between w-full text-[15px] flex items-center gap-2">
                  {domainBase}.{ext.tld}
                  <span className="text-[#104594] bg-[#7B66FF1A] text-[10px] font-bold px-2 py-1 rounded-md">
                    SAVE {ext.save}
                  </span>
                </div>
                <div className="flex mt-2 justify-between items-center">
                  <div>
                    <div className="text-[#797980] line-through text-sm mt-1">{ext.original}</div>
                    <div className="font-bold text-lg leading-tight mb-1">{ext.price}</div>
                    <div className="text-sm text-[#222225]">For first year</div>
                  </div>
                  <button className="border border-[#104594] p-2 rounded-md text-blue-600 hover:bg-blue-50 transition-colors">
                    <CartIcon uid={idx} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="p-5 pt-0">
            <button className="w-full border border-[#1e3a8a] text-[#1e3a8a] py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors">
              See all domains
            </button>
          </div>
        </div>
      </div>

      {/* Transfer Card */}
      <div className="border-[#DEDEE2] bg-white border relative rounded-2xl p-6">
        <h3 className="text-xl font-bold mb-3">Is {domain} your domain?</h3>
        <p className="text-[15px] text-gray-600 mb-6 leading-relaxed">
          Transfer this domain today. You can also choose to add hosting, email, SSL and more.
        </p>
        <button className="w-full border border-[#1e3a8a] text-[#1e3a8a] py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors">
          Transfer now
        </button>
      </div>
    </div>
  );
};

export default WhoisSidebar;
