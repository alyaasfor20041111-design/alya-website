function FilterTabs({ label, tabs, active, onSelect }) {
  return (
    <div role="tablist" aria-label={label} className="flex [scrollbar-width:none] max-w-full gap-1 self-start overflow-x-auto rounded-full border border-line bg-tint p-1.5 text-[15px] font-medium">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onSelect(tab.id)}
          className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2 transition ${active === tab.id ? 'bg-ink text-bg' : 'hover:text-pink'}`}
        >
          {tab.label}
          <span className="font-mono text-xs opacity-60">{tab.count}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
