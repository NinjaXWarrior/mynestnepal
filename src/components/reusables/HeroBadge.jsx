export default function HeroBadge({ icon, children }) {
  return (
    <p className="flex w-fit px-2 mb-4 py-1 gap-2 rounded-md bg-white bg-[linear-gradient(93deg,#89BFFF_-30.8%,#E6F2FF_22.8%,#EBF4FF_57.4%,#89BFFF_111.65%),linear-gradient(94deg,rgba(255,191,191,0.45)_-17.68%,rgba(255,237,237,0.45)_23.64%,rgba(255,237,237,0.45)_50.32%,rgba(255,191,191,0.45)_92.15%)] items-center font-medium">
      {icon}
      {children}
    </p>
  );
}
