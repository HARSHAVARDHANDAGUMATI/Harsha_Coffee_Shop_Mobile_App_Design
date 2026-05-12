import { motion } from 'framer-motion'

function CoffeeImage({ coffee }) {
  return (
    <div className="relative mt-4 overflow-hidden rounded-[24px] bg-[#f2f2f2]">
      {/* Enhanced Animated Vapour Effect */}
      <div className="absolute left-1/2 top-[15%] z-20 flex -translate-x-1/2 justify-center opacity-40">
        {[1, 2, 3].map((i) => (
          <motion.svg
            key={i}
            width="60"
            height="100"
            viewBox="0 0 100 200"
            initial={{ y: 20, opacity: 0, scale: 0.5, filter: "blur(4px)" }}
            animate={{
              y: -140,
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.1, 1.5],
              x: [0, i % 2 === 0 ? 20 : -20, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.9,
              ease: "easeOut"
            }}
            className="absolute"
          >
            <path
              d="M50,180 Q40,150 50,120 Q60,90 50,60 Q40,30 50,0"
              stroke="white"
              strokeWidth="15"
              fill="none"
              strokeLinecap="round"
            />
          </motion.svg>
        ))}
      </div>

      <motion.img 
        initial={{ scale: 1.1 }}
        animate={{ 
          scale: 1,
          y: [0, -5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        src={coffee.image} 
        alt={coffee.name} 
        className="h-[220px] w-full object-cover md:h-[600px] md:rounded-[32px] md:shadow-2xl" 
      />
    </div>
  )
}

export default CoffeeImage
