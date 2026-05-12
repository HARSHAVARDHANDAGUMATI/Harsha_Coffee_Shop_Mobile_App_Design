import { Bell, Heart, Home, ShoppingBag } from 'lucide-react'
import clsx from 'clsx'
import { useNavigate } from 'react-router-dom'
import { bottomNavItems } from '../../data/coffeeData'

const iconMap = {
  home: Home,
  favorite: Heart,
  bag: ShoppingBag,
  notifications: Bell,
}

function BottomNavbar({ active = 'home' }) {
  const navigate = useNavigate()

  return (
    <nav className="absolute bottom-0 left-0 right-0 border-t border-[#f0f0f0] bg-white/95 px-9 pb-8 pt-4 backdrop-blur lg:left-1/2 lg:bottom-8 lg:right-auto lg:w-auto lg:-translate-x-1/2 lg:rounded-full lg:border lg:px-6 lg:pb-4 lg:pt-4 lg:shadow-[0_16px_30px_rgba(40,24,15,0.12)]">
      <div className="flex items-center justify-between gap-10 lg:gap-8">
        {bottomNavItems.map((item) => {
          const Icon = iconMap[item.key]
          const isActive = item.key === active

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => item.key === 'home' && navigate('/home')}
              className={clsx(
                'relative flex flex-col items-center gap-1 text-[#c4c4c4] transition-colors',
                isActive && 'text-primary',
              )}
              aria-label={item.label}
            >
              <Icon size={22} strokeWidth={2.2} />
              <span
                className={clsx(
                  'h-1 w-2 rounded-full bg-transparent transition-colors',
                  isActive && 'bg-primary',
                )}
              />
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNavbar
