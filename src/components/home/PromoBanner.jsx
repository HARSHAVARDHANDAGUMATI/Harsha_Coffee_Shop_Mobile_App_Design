import { motion } from 'framer-motion'

function PromoBanner({ promo }) {
  // Generate random properties for 12 falling beans
  const beans = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 90}%`,
    duration: 3 + Math.random() * 4,
    delay: Math.random() * 5,
    size: 12 + Math.random() * 14,
    rotation: Math.random() * 360,
  }))

  return (
    <div className="relative mt-6 overflow-hidden rounded-[28px] bg-[#987554] p-6 md:mt-10 md:p-12 md:rounded-[40px]">
      {/* Falling Coffee Beans Background Effect */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
        {beans.map((bean) => (
          <motion.div
            key={bean.id}
            className="absolute top-0 rounded-[40%] bg-[#4a2e1b] shadow-sm"
            style={{
              left: bean.left,
              width: bean.size,
              height: bean.size * 1.4, // Make it oval like a bean
            }}
            initial={{ y: -50, rotate: bean.rotation, opacity: 0 }}
            animate={{
              y: [null, 400],
              rotate: [null, bean.rotation + 360],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: bean.duration,
              delay: bean.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Bean crease line */}
            <div className="absolute inset-x-0 top-1/2 h-[1px] w-full -translate-y-1/2 rotate-12 bg-[#2d1b0f] opacity-50" />
          </motion.div>
        ))}
      </div>

      {/* Decorative patterns */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 space-y-1 opacity-20 md:left-8 md:space-y-2 z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-[1px] w-3 border-t-2 border-white rotate-[-45deg] md:w-6" />
        ))}
      </div>
      
      {/* Right Coffee Asset */}
      <div className="absolute -right-10 -top-10 z-10 h-[220px] w-[220px] overflow-hidden rounded-full border-[6px] border-[#8a6a4b] shadow-2xl md:h-[350px] md:w-[350px] md:border-[10px]">
        <img
          src="/images/promo-assets.png"
          alt="Coffee cup"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-20 flex flex-col items-start gap-3 md:gap-6">
        <span className="rounded-[8px] bg-[#ed5151] px-2.5 py-1 text-[13px] font-bold text-white md:px-4 md:py-2 md:text-[18px]">
          {promo.tag}
        </span>
        <div className="mt-2 w-[65%] md:mt-4 md:w-[60%] lg:w-[50%]">
          <h2 className="relative inline text-[28px] font-bold leading-[1.4] text-white md:text-[48px] md:leading-[1.4]">
            <span className="box-decoration-clone bg-[#1c1c1c] px-3 py-1 md:px-4 md:py-2">
              Buy one get one FREE
            </span>
          </h2>
        </div>
      </div>
    </div>
  )
}

export default PromoBanner
