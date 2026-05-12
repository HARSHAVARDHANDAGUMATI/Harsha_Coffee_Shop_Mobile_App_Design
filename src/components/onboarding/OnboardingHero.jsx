import { motion } from 'framer-motion'
import heroImage from '../../assets/onboarding-hero.png'

function OnboardingHero({ className = '' }) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-black transition-all duration-700 ${className} rounded-b-[48px]`}
    >
      {/* Animated Falling Beans */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: -50, 
              x: Math.random() * 400 - 200, 
              rotate: 0, 
              opacity: 0 
            }}
            animate={{ 
              y: [null, 600], 
              rotate: 360,
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: Math.random() * 2 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
            style={{ left: `${Math.random() * 100}%` }}
            className="absolute h-4 w-2.5 rounded-full bg-[#3d2b1f] shadow-inner"
          />
        ))}
      </div>

      {/* Enhanced Animated Vapour Effect */}
      <div className="absolute left-1/2 top-[40%] z-20 flex -translate-x-1/2 justify-center">
        {[1, 2, 3].map((i) => (
          <motion.svg
            key={i}
            width="80"
            height="120"
            viewBox="0 0 100 200"
            initial={{ y: 20, opacity: 0, scale: 0.5, filter: "blur(8px)" }}
            animate={{
              y: -180,
              opacity: [0, 0.7, 0],
              scale: [0.5, 1.2, 1.8],
              x: [0, i % 2 === 0 ? 30 : -30, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "easeOut"
            }}
            className="absolute"
          >
            <path
              d="M50,180 Q40,150 50,120 Q60,90 50,60 Q40,30 50,0"
              stroke="white"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              className="opacity-40"
            />
          </motion.svg>
        ))}
      </div>

      <motion.img
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ 
          scale: 1.1, 
          opacity: 1,
          y: [0, -10, 0]
        }}
        transition={{
          scale: { duration: 1.5, ease: "easeOut" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
        src={heroImage}
        alt="Coffee cup in roasted beans"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black" />
    </div>
  )
}

export default OnboardingHero
