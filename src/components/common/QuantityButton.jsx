function QuantityButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e4e4e4] bg-white text-base font-semibold text-[#2f2d2c] md:h-9 md:w-9 md:text-xl"
    >
      {children}
    </button>
  )
}

export default QuantityButton
