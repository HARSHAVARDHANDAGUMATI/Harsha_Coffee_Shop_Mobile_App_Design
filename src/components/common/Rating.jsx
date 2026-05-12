import { Star } from 'lucide-react'

function Rating({ rating, reviews, small = false }) {
  return (
    <div className="flex items-center gap-1 text-sm font-semibold text-[#2f2d2c]">
      <Star
        size={small ? 12 : 18}
        className="fill-[#fbbf24] text-[#fbbf24]"
        strokeWidth={2}
      />
      <span>{rating}</span>
      {typeof reviews === 'number' && (
        <span className="font-medium text-[#9b9b9b]">({reviews})</span>
      )}
    </div>
  )
}

export default Rating
