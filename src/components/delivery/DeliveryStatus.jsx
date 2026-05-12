function DeliveryStatus({ info }) {
  return (
    <div className="rounded-2xl border border-[#efefef] bg-white p-4">
      <div className="flex items-center gap-4">
        <div className="flex h-[62px] min-w-[62px] items-center justify-center rounded-2xl border border-[#f4f4f4] bg-white">
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* High-Fidelity Scooter Wheels */}
            <circle cx="18" cy="52" r="6" fill="#2f2d2c" />
            <circle cx="48" cy="52" r="6" fill="#2f2d2c" />
            <circle cx="18" cy="52" r="2.5" fill="#f4f4f4" />
            <circle cx="48" cy="52" r="2.5" fill="#f4f4f4" />
            
            {/* Scooter Body & Chassis */}
            <path d="M12 48H52L58 35H16L12 48Z" fill="#c67c4e" />
            <path d="M48 48V35H60V42" stroke="#c67c4e" strokeWidth="4" strokeLinecap="round" />
            
            {/* Large Delivery Box */}
            <rect x="2" y="32" width="16" height="16" rx="3" fill="#c67c4e" />
            <path d="M2 40H18" stroke="white" strokeWidth="1.5" opacity="0.3" />
            
            {/* Realistic Rider Silhouette (Sitting) */}
            {/* Torso & Jacket */}
            <path d="M34 35L26 18H46L38 35H34Z" fill="#c67c4e" />
            {/* Arms reaching for handles */}
            <path d="M44 22L56 35" stroke="#c67c4e" strokeWidth="3.5" strokeLinecap="round" />
            {/* Head & Safety Helmet */}
            <circle cx="36" cy="11" r="6" fill="#c67c4e" />
            <path d="M36 5H46L44 9H36V5Z" fill="#c67c4e" /> {/* Helmet Visor */}
            
            {/* Lighting/Detail Overlays */}
            <path d="M28 22H44" stroke="white" strokeWidth="2" opacity="0.2" />
          </svg>
        </div>
        <div>
          <h3 className="text-[16px] font-bold text-[#2f2d2c]">{info.title}</h3>
          <p className="mt-1 text-xs leading-5 text-[#808080]">{info.message}</p>
        </div>
      </div>
    </div>
  )
}

export default DeliveryStatus
