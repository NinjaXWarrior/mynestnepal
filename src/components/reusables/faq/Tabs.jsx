const Tabs = ({ tabs, activeTab, onTabChange, activeBarColor }) => (
  <div className="flex flex-wrap gap-2 mb-10">
    {tabs.map((tab, i) => (
      <button
        key={i}
        onClick={() => onTabChange(i)}
        className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
        style={{
          background: activeTab === i ? activeBarColor : "rgba(255,255,255,0.15)",
          color: "#fff",
          border: activeTab === i ? "none" : "1px solid rgba(255,255,255,0.2)",
        }}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default Tabs;
