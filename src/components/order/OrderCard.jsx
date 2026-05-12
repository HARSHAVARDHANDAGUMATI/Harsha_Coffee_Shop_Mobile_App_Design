import QuantityButton from '../common/QuantityButton'

function OrderCard({ coffee, quantity, onDecrement, onIncrement }) {
  return (
    <section className="flex items-center justify-between py-4 md:py-6">
      <div className="flex items-center gap-4 md:gap-6">
        <img src={coffee.image} alt={coffee.name} className="h-[54px] w-[54px] rounded-xl object-cover md:h-[80px] md:w-[80px] md:rounded-2xl" />
        <div>
          <h3 className="text-[16px] font-bold text-[#2f2d2c] md:text-xl">{coffee.name}</h3>
          <p className="mt-0.5 text-xs text-[#9b9b9b] md:mt-1 md:text-sm">{coffee.subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <QuantityButton onClick={onDecrement}>-</QuantityButton>
        <span className="min-w-[14px] text-center text-[14px] font-semibold text-[#2f2d2c] md:text-lg">
          {quantity}
        </span>
        <QuantityButton onClick={onIncrement}>+</QuantityButton>
      </div>
    </section>
  )
}

export default OrderCard
