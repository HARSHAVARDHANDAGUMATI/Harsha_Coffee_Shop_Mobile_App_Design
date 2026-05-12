import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'

function BuySection({ coffee, isDesktop }) {
  const navigate = useNavigate()

  const containerClasses = isDesktop
    ? "w-full rounded-2xl bg-[#f9f9f9] p-6 shadow-sm border border-[#efefef]"
    : "fixed bottom-0 left-0 z-50 w-full rounded-t-[32px] bg-white px-7 pb-8 pt-6 shadow-[0_-10px_50px_rgba(0,0,0,0.08)]"

  return (
    <div className={containerClasses}>
      <div className={`flex ${isDesktop ? 'flex-col gap-6' : 'items-center justify-between'}`}>
        <div>
          <p className="text-[14px] font-normal text-[#9b9b9b] md:text-[18px]">Price</p>
          <p className="mt-1 text-[22px] font-bold text-[#c67c4e] md:text-[32px]">${coffee.price.toFixed(2)}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate(`/order/${coffee.id}`)}
          className={`flex h-[62px] ${isDesktop ? 'w-full' : 'w-[217px]'} items-center justify-center rounded-[20px] bg-[#c67c4e] text-[16px] font-bold text-white transition-all hover:bg-[#b06a3e] active:scale-95 md:h-[80px] md:text-[22px]`}
        >
          Buy Now
        </button>
      </div>
    </div>
  )
}

export default BuySection
