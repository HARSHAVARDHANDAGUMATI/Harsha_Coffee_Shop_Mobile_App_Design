import clsx from 'clsx'

function DeliveryTabs({ activeTab, onChange }) {
  return (
    <div className="mt-8 rounded-[14px] bg-[#f2f2f2] p-1">
      <div className="flex gap-1">
        {['Deliver', 'Pick Up'].map((tab) => {
          const isActive = tab === activeTab

          return (
            <button
              key={tab}
              type="button"
              onClick={() => onChange(tab)}
              className={clsx(
                'flex-1 rounded-[10px] py-2.5 text-base font-semibold transition-all',
                isActive ? 'bg-[#c67c4e] text-white shadow-sm' : 'text-[#2f2d2c]',
              )}
            >
              {tab}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DeliveryTabs
