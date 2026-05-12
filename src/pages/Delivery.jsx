import { AnimatePresence, motion } from 'framer-motion'
import { MessageSquare, Phone, X } from 'lucide-react'
import { useState } from 'react'
import CourierCard from '../components/delivery/CourierCard'
import DeliveryMap from '../components/delivery/DeliveryMap'
import DeliveryStatus from '../components/delivery/DeliveryStatus'
import TrackingBar from '../components/delivery/TrackingBar'
import { deliveryInfo } from '../data/coffeeData'

function Delivery() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <main className="relative h-screen w-full overflow-hidden bg-white md:flex">
      {/* Tracking Info Side Panel (Left on Desktop) */}
      <motion.section
        initial={window.innerWidth >= 768 ? { x: -100, opacity: 0 } : { y: '65%' }}
        animate={window.innerWidth >= 768 ? { x: 0, opacity: 1 } : { y: '65%' }}
        drag={window.innerWidth >= 768 ? false : "y"}
        dragConstraints={{ top: 0, bottom: 450 }}
        dragElastic={0.05}
        className="absolute inset-x-0 bottom-0 z-20 min-h-[85vh] rounded-t-[32px] bg-white px-7 pb-12 pt-4 shadow-[0_-15px_45px_rgba(0,0,0,0.1)] md:relative md:inset-auto md:z-10 md:min-h-screen md:w-[450px] md:rounded-none md:border-r md:border-[#efefef] md:pt-16 md:shadow-none"
      >
        {/* Slider Handle (Mobile Only) */}
        <div className="mx-auto flex h-6 w-full cursor-grab items-start justify-center active:cursor-grabbing md:hidden">
          <div className="h-1.5 w-11 rounded-full bg-[#efefef]" />
        </div>
        
        <div className="mt-4 text-center md:mt-0 md:text-left">
          <h1 className="text-[20px] font-bold text-[#2f2d2c] md:text-4xl">{deliveryInfo.eta}</h1>
          <p className="mt-1 text-[14px] text-[#808080] md:mt-2 md:text-lg">
            Delivery to <span className="font-bold text-[#2f2d2c]">Jl. Kpg Sutoyo</span>
          </p>
        </div>

        <div className="mt-5 px-1 md:mt-12">
          <TrackingBar />
        </div>

        <div className="mt-6 md:mt-16">
          <DeliveryStatus info={deliveryInfo} />
          <div className="mt-4 md:mt-10">
            <CourierCard 
              courier={deliveryInfo.courier} 
              onCall={() => setIsContactOpen(true)}
            />
          </div>
        </div>

        {/* Home Indicator (Mobile Only) */}
        <div className="mx-auto mt-8 h-1.5 w-32 rounded-full bg-[#111] md:hidden" />
      </motion.section>

      {/* Map Area (Right on Desktop) */}
      <div className="absolute inset-0 h-full w-full md:relative md:flex-1">
        <DeliveryMap />
      </div>

      {/* Contact Popup (Modal) */}
      <AnimatePresence>
        {isContactOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactOpen(false)}
              className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            />
            
            {/* Modal Container */}
            <div className="pointer-events-none absolute inset-0 z-50 flex items-end justify-center md:items-center">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="pointer-events-auto w-full rounded-t-[32px] bg-white px-7 pb-12 pt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] md:w-[400px] md:rounded-[32px]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[20px] font-bold text-[#2f2d2c]">Contact Courier</h2>
                  <button 
                    onClick={() => setIsContactOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f9f9f9]"
                  >
                    <X size={20} className="text-[#2f2d2c]" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  {/* Call Option */}
                  <button
                    className="flex items-center gap-4 rounded-2xl border border-[#efefef] p-5 transition-all active:scale-[0.98] active:bg-[#f9f9f9]"
                    onClick={() => setIsContactOpen(false)}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c67c4e]/10 text-[#c67c4e]">
                      <Phone size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[16px] font-bold text-[#2f2d2c]">Call {deliveryInfo.courier.name}</p>
                      <p className="text-[12px] text-[#808080]">Voice call through app</p>
                    </div>
                  </button>

                  {/* Message Option */}
                  <button
                    className="flex items-center gap-4 rounded-2xl border border-[#efefef] p-5 transition-all active:scale-[0.98] active:bg-[#f9f9f9]"
                    onClick={() => setIsContactOpen(false)}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c67c4e]/10 text-[#c67c4e]">
                      <MessageSquare size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-[16px] font-bold text-[#2f2d2c]">Message {deliveryInfo.courier.name}</p>
                      <p className="text-[12px] text-[#808080]">Direct message to courier</p>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setIsContactOpen(false)}
                  className="mt-8 w-full rounded-2xl bg-[#f9f9f9] py-5 text-[16px] font-bold text-[#2f2d2c] transition-all active:scale-[0.98]"
                >
                  Cancel
                </button>
              </motion.div>
            </div>

          </>
        )}
      </AnimatePresence>
    </main>
  )
}

export default Delivery
