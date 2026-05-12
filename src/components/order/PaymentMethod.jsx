import { ChevronDown, Wallet } from 'lucide-react'

function PaymentMethod({ method }) {
  return (
    <div className="flex items-center justify-between bg-white px-2 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff5ef] text-[#c67c4e]">
          <Wallet size={20} />
        </div>
        <div>
          <p className="text-[14px] font-bold text-[#2f2d2c]">{method.label}</p>
          <p className="mt-0.5 text-[12px] font-bold text-[#c67c4e]">
            $ {method.total.toFixed(2)}
          </p>
        </div>
      </div>
      <ChevronDown size={20} className="text-[#2f2d2c]" />
    </div>
  )
}

export default PaymentMethod
