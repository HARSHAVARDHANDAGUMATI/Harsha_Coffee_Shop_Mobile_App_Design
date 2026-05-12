import { FileText, MapPinned, PenLine } from 'lucide-react'

function AddressCard({ address, onEditAddress, onAddNote, note, title = "Delivery Address" }) {
  return (
    <section className="mt-6">
      <h2 className="text-xl font-semibold text-[#2f2d2c]">{title}</h2>
      <p className="mt-4 text-[16px] font-semibold text-[#2f2d2c]">{address.title}</p>
      <p className="mt-1 text-sm text-[#9b9b9b]">{address.subtitle}</p>
      {note && (
        <div className="mt-3 rounded-xl bg-[#f9f9f9] p-3 text-sm text-[#2f2d2c]">
          <span className="font-bold">Note:</span> {note}
        </div>
      )}
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={onEditAddress}
          className="inline-flex items-center gap-2 rounded-full border border-[#dedede] px-4 py-1.5 text-[14px] font-medium text-[#2f2d2c] transition-all active:scale-95"
        >
          <PenLine size={14} className="text-[#2f2d2c]" />
          Edit Address
        </button>
        <button
          type="button"
          onClick={onAddNote}
          className="inline-flex items-center gap-2 rounded-full border border-[#dedede] px-4 py-1.5 text-[14px] font-medium text-[#2f2d2c] transition-all active:scale-95"
        >
          <FileText size={14} className="text-[#2f2d2c]" />
          {note ? 'Edit Note' : 'Add Note'}
        </button>
      </div>
    </section>
  )
}

export default AddressCard
