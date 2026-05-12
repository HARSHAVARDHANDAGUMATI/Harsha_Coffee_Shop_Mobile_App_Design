function PaymentSummary({ summary }) {
  return (
    <section className="mt-6">
      <h2 className="text-xl font-semibold text-[#2f2d2c]">Payment Summary</h2>
      <div className="mt-4 space-y-4 text-base">
        <div className="flex items-center justify-between">
          <span className="text-[#757575]">Price</span>
          <span className="font-semibold text-[#2f2d2c]">${summary.price.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#757575]">Delivery Fee</span>
          <div className="flex items-center gap-2">
            <span className="text-[#9b9b9b] line-through">${summary.deliveryFee.toFixed(1)}</span>
            <span className="font-semibold text-[#2f2d2c]">
              ${summary.discountedDeliveryFee.toFixed(1)}
            </span>
          </div>
        </div>
        {summary.discount > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-[#757575]">Discount Applied</span>
            <span className="font-semibold text-[#c67c4e]">-${summary.discount.toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className="mt-4 border-t border-[#f4f4f4] pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[#2f2d2c] font-semibold text-lg">Total Payment</span>
          <span className="text-[#2f2d2c] font-bold text-lg">${summary.total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  )
}

export default PaymentSummary
