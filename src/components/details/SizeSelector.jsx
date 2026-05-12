import clsx from 'clsx'

function SizeSelector({ activeSize, onChange }) {
  return (
    <section className="mt-6 md:mt-0">
      <h2 className="text-[16px] font-bold text-[#2f2d2c] md:text-[22px]">Size</h2>
      <div className="mt-4 grid grid-cols-3 gap-3 md:mt-6 md:gap-5">
        {['S', 'M', 'L'].map((size) => {
          const isActive = size === activeSize

          return (
            <button
              key={size}
              type="button"
              onClick={() => onChange(size)}
              className={clsx(
                'flex h-11 items-center justify-center rounded-[12px] border text-sm transition-all md:h-16 md:rounded-[16px] md:text-lg',
                isActive
                  ? 'border-[#c67c4e] bg-[#fff5ee] font-bold text-[#c67c4e]'
                  : 'border-[#ededed] bg-white font-normal text-[#2f2d2c]',
              )}
            >
              {size}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default SizeSelector
