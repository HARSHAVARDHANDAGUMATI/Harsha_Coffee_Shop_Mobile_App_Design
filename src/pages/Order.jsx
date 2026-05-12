import { ChevronLeft, ChevronRight, Percent, X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Button from '../components/common/Button'
import AddressCard from '../components/order/AddressCard'
import DeliveryTabs from '../components/order/DeliveryTabs'
import OrderCard from '../components/order/OrderCard'
import PaymentMethod from '../components/order/PaymentMethod'
import PaymentSummary from '../components/order/PaymentSummary'
import {
  deliveryAddress,
  pickupAddress,
  getCoffeeById,
  paymentMethod,
  paymentSummary,
} from '../data/coffeeData'

function Order() {
  const navigate = useNavigate()
  const { coffeeId } = useParams()
  const coffee = getCoffeeById(coffeeId)
  const [activeTab, setActiveTab] = useState('Deliver')
  const [quantity, setQuantity] = useState(1)
  
  // New States for Address and Note
  const [deliveryAddr, setDeliveryAddr] = useState(deliveryAddress)
  const [pickupAddr, setPickupAddr] = useState(pickupAddress)
  const [note, setNote] = useState('')
  const [editingField, setEditingField] = useState(null) // 'address' | 'note' | null
  const [tempValue, setTempValue] = useState('')

  const [isDiscountApplied, setIsDiscountApplied] = useState(true)

  const discountAmount = isDiscountApplied ? 1.0 : 0
  const summary = {
    ...paymentSummary,
    price: Number((coffee.price * quantity).toFixed(2)),
    discount: discountAmount,
    total: Number((coffee.price * quantity + paymentSummary.discountedDeliveryFee - discountAmount).toFixed(2)),
  }

  const currentAddress = activeTab === 'Deliver' ? deliveryAddr : pickupAddr

  const handleSave = () => {
    if (editingField === 'address') {
      if (activeTab === 'Deliver') {
        setDeliveryAddr({ ...deliveryAddr, title: tempValue })
      } else {
        setPickupAddr({ ...pickupAddr, title: tempValue })
      }
    } else if (editingField === 'note') {
      setNote(tempValue)
    }
    setEditingField(null)
  }

  return (
    <main className="relative min-h-screen bg-white pb-10">
      <div className="mx-auto max-w-7xl">
        <header className="mt-8 flex items-center justify-between px-7">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-[#2f2d2c]"
            aria-label="Go back"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-semibold text-[#2f2d2c] md:text-2xl">Order</h1>
          <div className="w-6" />
        </header>

        <div className="mt-8 flex flex-col gap-8 px-7 md:flex-row md:items-start md:gap-16">
          {/* Left Column: Delivery Info */}
          <div className="md:flex-[1.5]">
            <DeliveryTabs activeTab={activeTab} onChange={setActiveTab} />
            <div className="mt-6">
              <AddressCard 
                title={activeTab === 'Deliver' ? 'Delivery Address' : 'Pickup Address'}
                address={currentAddress} 
                note={note}
                onEditAddress={() => {
                  setEditingField('address')
                  setTempValue(currentAddress.title)
                }}
                onAddNote={() => {
                  setEditingField('note')
                  setTempValue(note)
                }}
              />
            </div>
            
            <div className="mt-8">
              <OrderCard
                coffee={coffee}
                quantity={quantity}
                onDecrement={() => setQuantity((value) => Math.max(1, value - 1))}
                onIncrement={() => setQuantity((value) => value + 1)}
              />
            </div>
          </div>

          {/* Right Column: Payment & Summary */}
          <div className="md:flex-1">
            <div className="rounded-3xl border border-[#f4f4f4] bg-white p-6 md:shadow-sm">
              <button
                onClick={() => setIsDiscountApplied(!isDiscountApplied)}
                className={`flex w-full items-center justify-between rounded-2xl border ${
                  isDiscountApplied ? 'border-[#c67c4e] bg-[#c67c4e]/5' : 'border-[#ededed] bg-white'
                } px-4 py-4 transition-all active:scale-[0.98]`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center ${isDiscountApplied ? 'text-[#c67c4e]' : 'text-[#808080]'}`}>
                    <Percent size={24} />
                  </div>
                  <p className="text-[14px] font-bold text-[#2f2d2c]">
                    {isDiscountApplied ? '1 Discount Applied' : 'Apply Discount'}
                  </p>
                </div>
                <ChevronRight size={18} className={`transition-transform ${isDiscountApplied ? 'rotate-90 text-[#c67c4e]' : 'text-[#2f2d2c]'}`} />
              </button>

              <div className="mt-8">
                <PaymentSummary summary={summary} />
              </div>

              <div className="mt-8">
                <PaymentMethod method={{ ...paymentMethod, total: summary.total }} />
                <Button
                  fullWidth
                  className="mt-6"
                  onClick={() => navigate(`/delivery/${coffee.id}`)}
                >
                  Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingField && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingField(null)}
              className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            {/* Modal Container */}
            <div className="pointer-events-none absolute inset-0 z-50 flex items-end justify-center md:items-center">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="pointer-events-auto w-full rounded-t-[32px] bg-white px-7 pb-12 pt-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] md:w-[400px] md:rounded-[32px]"
              >
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] font-bold text-[#2f2d2c]">
                  {editingField === 'address' ? 'Edit Address' : 'Add Note'}
                </h2>
                <button onClick={() => setEditingField(null)}>
                  <X size={24} className="text-[#2f2d2c]" />
                </button>
              </div>
              
              <div className="mt-6">
                {editingField === 'address' ? (
                  <input
                    autoFocus
                    type="text"
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="w-full rounded-2xl border border-[#efefef] bg-[#f9f9f9] p-5 text-[16px] text-[#2f2d2c] outline-none focus:border-[#c67c4e]"
                    placeholder="Enter your address..."
                  />
                ) : (
                  <textarea
                    autoFocus
                    rows={4}
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="w-full rounded-2xl border border-[#efefef] bg-[#f9f9f9] p-5 text-[16px] text-[#2f2d2c] outline-none focus:border-[#c67c4e]"
                    placeholder="Add a note to your order..."
                  />
                )}
              </div>

              <Button fullWidth className="mt-8" onClick={handleSave}>
                Save Changes
              </Button>
            </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}

export default Order
