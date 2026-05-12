import { motion } from 'framer-motion'
import { Plus, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function CoffeeCard({ coffee }) {
  const navigate = useNavigate()

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative rounded-3xl bg-white p-3 shadow-[0_12px_34px_rgba(35,24,17,0.06)] transition-all hover:shadow-[0_20px_50px_rgba(198,124,78,0.1)] md:p-5"
      onClick={() => navigate(`/details/${coffee.id}`)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          navigate(`/details/${coffee.id}`)
        }
      }}
      role="button"
      tabIndex={0}
    >
      {/* Aroma Waves on Hover */}
      <div className="pointer-events-none absolute -top-4 left-1/2 flex -translate-x-1/2 gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-40">
        {[1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              y: [-10, -40],
              opacity: [0, 1, 0],
              scale: [0.5, 1.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="h-8 w-8 rounded-full bg-[#c67c4e]/20 blur-lg"
          />
        ))}
      </div>

      <div className="relative overflow-hidden rounded-[16px] flex-none">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={coffee.image} 
          alt={coffee.name} 
          className="h-32 w-full object-cover md:h-48" 
        />
        <div className="absolute right-0 top-0 flex items-center gap-1 rounded-bl-[16px] bg-black/15 px-2 py-1 backdrop-blur-md">
          <Star size={10} fill="#fbbe21" stroke="#fbbe21" className="md:h-3 md:w-3" />
          <span className="text-[10px] font-bold text-white md:text-[12px]">{coffee.rating}</span>
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col justify-between">
        <div className="flex-1">
          <div className="h-[40px] md:h-[60px]">
            <h3 className="group-hover:text-[#c67c4e] line-clamp-2 text-[16px] font-bold leading-tight text-[#2f2d2c] transition-colors md:text-[22px]">
              {coffee.name}
            </h3>
          </div>
          <p className="mt-0.5 truncate text-[12px] font-normal text-[#9b9b9b] md:text-[14px]">
            {coffee.subtitle}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[18px] font-bold text-[#2f2d2c] md:text-[24px]">
            $ {coffee.price.toFixed(2)}
          </span>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c67c4e] text-white shadow-lg shadow-[#c67c4e]/30 transition-transform md:h-14 md:w-14 md:rounded-2xl"
            aria-label={`Add ${coffee.name}`}
            onClick={(event) => {
              event.stopPropagation()
            }}
          >
            <Plus size={18} strokeWidth={4} className="md:h-6 md:w-6" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export default CoffeeCard
