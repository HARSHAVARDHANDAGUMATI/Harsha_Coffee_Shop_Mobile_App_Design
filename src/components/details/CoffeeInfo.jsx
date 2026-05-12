import { Star } from 'lucide-react'

const DeliveryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Wheels */}
    <circle cx="17.5" cy="18" r="2.2" stroke="#c67c4e" strokeWidth="1.6"/>
    <circle cx="6.5" cy="18" r="2.2" stroke="#c67c4e" strokeWidth="1.6"/>
    {/* Scooter Body & Frame */}
    <path d="M6.5 18H17.5M14 18L15.5 11.5H19L20.2 13.5V18" stroke="#c67c4e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Professional Delivery Box */}
    <rect x="2.5" y="10" width="5" height="6" rx="1.2" fill="#c67c4e"/>
    {/* Delivery Rider (Anatomic Silhouette) */}
    <circle cx="11.5" cy="5.2" r="1.8" fill="#c67c4e"/>
    <path d="M9.5 8.2C9.5 8.2 8.2 12.5 8.2 14.5H14.8C14.8 14.5 16.2 8.2 16.2 8.2H9.5Z" fill="#c67c4e"/>
    {/* Steering Handle */}
    <path d="M14.5 10L16 11.5" stroke="#c67c4e" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
)

const BeanIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#c67c4e" fillOpacity="0.1"/>
    <path d="M16 8C14.5 6.5 11.5 6 11.5 6C11.5 6 11 9 12.5 10.5C14 12 17 12.5 17 12.5C17 12.5 17.5 9.5 16 8Z" fill="#c67c4e"/>
    <path d="M8 16C9.5 17.5 12.5 18 12.5 18C12.5 18 13 15 11.5 13.5C10 12 7 11.5 7 11.5C7 11.5 6.5 14.5 8 16Z" fill="#c67c4e"/>
    <path d="M11 7C11 7 11.5 10.5 13 12C14.5 13.5 18 14 18 14" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeOpacity="0.5"/>
    <path d="M6 10C6 10 9.5 10.5 11 12C12.5 13.5 13 17 13 17" stroke="white" strokeWidth="0.5" strokeLinecap="round" strokeOpacity="0.5"/>
  </svg>
)

const MilkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6.5V20.5C18 21.3284 17.3284 22 16.5 22H7.5C6.67157 22 6 21.3284 6 20.5V6.5L8 4H16L18 6.5Z" fill="#c67c4e"/>
    <path d="M16 2H8L7 4H17L16 2Z" fill="#c67c4e"/>
    <path d="M6 13C6 13 8 11.5 12 11.5C16 11.5 18 13 18 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9"/>
  </svg>
)

function CoffeeInfo({ coffee }) {
  return (
    <div className="mt-4 border-b border-[#f0f0f0] pb-4 md:mt-0 md:pb-8">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-[26px] font-bold text-[#2f2d2c] tracking-tight md:text-[48px]">{coffee.name}</h1>
          <p className="text-[12px] text-[#9b9b9b] md:text-[18px]">{coffee.type}</p>
          <div className="mt-2 flex items-center gap-1.5 md:mt-4 md:gap-3">
            <Star size={18} fill="#fbbe21" stroke="#fbbe21" className="md:h-6 md:w-6" />
            <span className="text-[16px] font-bold text-[#2d2d2d] md:text-[22px]">{coffee.rating}</span>
            <span className="text-[12px] text-[#808080] md:text-[16px]">({coffee.reviews})</span>
          </div>
        </div>
        <div className="flex gap-3 md:gap-4">
          {[DeliveryIcon, BeanIcon, MilkIcon].map((IconComp, idx) => (
            <div
              key={idx}
              className="flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#f9f9f9] md:h-[64px] md:w-[64px] md:rounded-[20px]"
            >
              <div className="scale-100 md:scale-125">
                <IconComp />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CoffeeInfo
