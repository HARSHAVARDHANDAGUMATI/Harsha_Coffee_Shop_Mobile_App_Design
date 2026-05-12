import { ChevronDown, MapPin } from 'lucide-react'
import { useState } from 'react'
import BottomNavbar from '../components/common/BottomNavbar'
import SearchBar from '../components/common/SearchBar'
import CategoryTabs from '../components/home/CategoryTabs'
import CoffeeGrid from '../components/home/CoffeeGrid'
import PromoBanner from '../components/home/PromoBanner'
import { categories, filterCoffee, promoCard } from '../data/coffeeData'

function Home() {
  const [activeCategory, setActiveCategory] = useState('All Coffee')
  const [searchQuery, setSearchQuery] = useState('')

  const items = filterCoffee(activeCategory, searchQuery)

  return (
    <main className="relative min-h-screen bg-[#f9f9f9]">
      {/* Background Gradient */}
      <div className="absolute inset-x-0 top-0 h-[280px] bg-[linear-gradient(180deg,#202020_0%,#242424_100%)] md:h-[350px]" />

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto max-w-7xl px-8 pb-0 pt-5">
        {/* Header Section */}
        <div className="mt-4 flex flex-col gap-4 md:mt-8 md:flex-row md:items-center md:justify-between md:gap-20">
          {/* Left: Location */}
          <div className="flex-none">
            <p className="text-[12px] font-medium text-[#b7b7b7] md:text-[16px]">Location</p>
            <div className="mt-1 inline-flex items-center gap-1.5 text-[18px] font-bold text-white md:text-[24px]">
              Bilzen, Tanjungbalai
              <ChevronDown size={18} className="mt-0.5 text-[#b7b7b7] md:h-6 md:w-6" />
            </div>
          </div>

          {/* Right: Search Bar (Stretched) */}
          <div className="mt-2 flex-1 md:mt-0 md:max-w-5xl">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
        
        <div className="md:mt-6">
          <PromoBanner promo={promoCard} />
        </div>
      </div>

      {/* Content Section (White Background) */}
      <div className="relative z-10 mx-auto -mt-2 max-w-7xl rounded-t-[32px] bg-[#f9f9f9] px-8 pt-6 pb-24 md:mt-10 md:rounded-[32px] md:shadow-sm">
        <div className="md:px-4">
          <CategoryTabs
            activeCategory={activeCategory}
            categories={categories}
            onChange={setActiveCategory}
          />
          {items.length > 0 ? (
            <CoffeeGrid items={items} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg font-bold text-[#2f2d2c]">No coffee found</p>
              <p className="text-sm text-[#9b9b9b]">Try searching for something else</p>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        <BottomNavbar active="home" />
      </div>
    </main>
  )
}

export default Home
