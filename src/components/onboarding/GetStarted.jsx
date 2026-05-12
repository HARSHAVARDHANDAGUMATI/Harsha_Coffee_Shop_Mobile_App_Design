import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'

function GetStarted({ className = '' }) {
  const navigate = useNavigate()

  return (
    <div
      className={`flex flex-1 w-full flex-col items-center justify-evenly px-8 pb-8 pt-2 text-center text-white ${className}`}
    >
      <div className="flex flex-col items-center">
        <h1 className="max-w-[320px] text-[32px] font-semibold leading-[1.2] tracking-tight md:max-w-[600px] md:text-[54px]">
          Fall in Love with <br />
          Coffee in Blissful <br />
          Delight!
        </h1>
        <p className="mt-3 max-w-[280px] text-[14px] leading-relaxed text-[#a9a9a9] md:max-w-[500px] md:text-[20px]">
          Welcome to our cozy coffee corner, where
          every cup is a delightful for you.
        </p>
      </div>
      <div className="w-full px-4 md:max-w-md">
        <Button
          fullWidth={true}
          className="rounded-[20px] bg-[#c67c4e] py-6 text-[18px] font-semibold text-white transition-all hover:bg-[#b06a3e] active:scale-[0.98] md:py-8 md:text-[22px]"
          onClick={() => navigate('/home')}
        >
          Get Started
        </Button>
      </div>
    </div>
  )
}

export default GetStarted
