import { PhoneCall } from 'lucide-react'

function CourierCard({ courier, onCall }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src={courier.avatar}
          alt={courier.name}
          className="h-[54px] w-[54px] rounded-xl object-cover"
        />
        <div>
          <h3 className="text-[16px] font-bold text-[#2f2d2c]">{courier.name}</h3>
          <p className="text-[12px] text-[#808080]">{courier.role}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onCall}
        className="flex h-[54px] w-[54px] items-center justify-center rounded-xl border border-[#efefef] bg-white text-[#2f2d2c] shadow-sm transition-all active:scale-95"
        aria-label="Call courier"
      >
        <PhoneCall size={24} strokeWidth={1.5} />
      </button>
    </div>
  )
}

export default CourierCard
