import { ChevronLeft, Heart } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BuySection from '../components/details/BuySection'
import CoffeeImage from '../components/details/CoffeeImage'
import CoffeeInfo from '../components/details/CoffeeInfo'
import Description from '../components/details/Description'
import SizeSelector from '../components/details/SizeSelector'
import { detailHighlights, getCoffeeById } from '../data/coffeeData'

function Details() {
  const navigate = useNavigate()
  const { coffeeId } = useParams()
  const coffee = getCoffeeById(coffeeId)
  const [activeSize, setActiveSize] = useState('M')

  return (
    <main className="min-h-screen bg-white pb-36 md:pb-0">
      <div className="mx-auto max-w-7xl">
        <header className="mt-4 flex items-center justify-between px-7 md:mt-10">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-[#2f2d2c]"
            aria-label="Go back"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-[#2f2d2c] md:text-3xl">Detail</h1>
          <button
            type="button"
            className="text-[#2f2d2c]"
            aria-label="Add to favorites"
          >
            <Heart size={24} strokeWidth={2} className="md:h-8 md:w-8" />
          </button>
        </header>

        <div className="mt-6 flex flex-col px-7 md:flex-row md:items-start md:gap-24 md:pb-20">
          <div className="md:flex-1">
            <CoffeeImage coffee={coffee} />
          </div>
          <div className="md:flex-1 md:pt-10">
            <CoffeeInfo coffee={coffee} highlights={detailHighlights} />
            <div className="md:mt-8">
              <Description text={coffee.description} />
            </div>
            <div className="md:mt-8">
              <SizeSelector activeSize={activeSize} onChange={setActiveSize} />
            </div>
            
            {/* Desktop Buy Section (Visible only on desktop) */}
            <div className="hidden md:mt-10 md:block">
              <BuySection coffee={coffee} isDesktop />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Buy Section (Visible only on mobile) */}
      <div className="md:hidden">
        <BuySection coffee={coffee} />
      </div>
    </main>
  )
}

export default Details
