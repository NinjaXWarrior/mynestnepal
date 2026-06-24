const InfoRow = ({ label, value }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
    <div className="text-sm font-semibold text-[#1D1E20]">{label}</div>
    <div className="text-[16px] text-[#1D1E20] sm:col-span-2 wrap-break-word">
      {value || "-"}
    </div>
  </div>
);

export default InfoRow;
