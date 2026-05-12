import { ChevronLeft, Crosshair } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function DeliveryMap() {
  const navigate = useNavigate()

  return (
    <div className="relative h-full overflow-hidden">
      {/* Real Map Image Background */}
      <img 
        src="/images/map.png" 
        alt="Delivery Map" 
        className="h-full w-full object-cover md:object-cover md:object-center transition-transform duration-700"
      />
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute left-7 top-7 z-20 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2f2d2c] shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all active:scale-90"
      >
        <ChevronLeft size={22} />
      </button>

      {/* GPS Button */}
      <div className="absolute right-7 top-7 z-20 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2f2d2c] shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all active:scale-90 cursor-pointer">
        <Crosshair size={20} />
      </div>
    </div>
  )
}

export default DeliveryMap
