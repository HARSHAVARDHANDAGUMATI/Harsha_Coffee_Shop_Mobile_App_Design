import { Search, SlidersHorizontal } from 'lucide-react'

function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-14 flex-1 items-center gap-3 rounded-2xl bg-[#2a2a2a] px-4 text-white md:h-20 md:gap-5 md:px-8">
        <Search size={20} strokeWidth={2.2} className="text-[#989898] md:h-7 md:w-7" />
        <input
          type="text"
          placeholder="Search coffee"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-[#989898] md:text-lg"
        />
      </div>
      <button
        type="button"
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c67c4e] text-white shadow-[0_14px_28px_rgba(198,124,78,0.3)] md:h-20 md:w-20"
        aria-label="Filter coffee"
      >
        <SlidersHorizontal size={20} strokeWidth={2.2} md:h-7 md:w-7 />
      </button>
    </div>
  )
}

export default SearchBar
