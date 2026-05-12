import clsx from 'clsx'

function CategoryTabs({ activeCategory, categories, onChange }) {
  return (
    <div className="mt-6 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((category) => {
        const isActive = category === activeCategory

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={clsx(
              'shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all',
              isActive ? 'bg-primary text-white' : 'bg-white text-[#a2a2a2]',
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryTabs
