import GetStarted from '../components/onboarding/GetStarted'
import OnboardingHero from '../components/onboarding/OnboardingHero'

function Onboarding() {
  return (
    <main className="relative flex h-screen w-full flex-col overflow-hidden bg-black md:flex-row">
      <div className="h-[55%] w-full md:h-full md:flex-1">
        <OnboardingHero className="h-full" />
      </div>
      <div className="flex flex-1 items-center justify-center bg-black px-4 md:flex-1">
        <div className="w-full max-w-md md:max-w-2xl">
          <GetStarted className="h-full" />
        </div>
      </div>
    </main>
  )
}

export default Onboarding
