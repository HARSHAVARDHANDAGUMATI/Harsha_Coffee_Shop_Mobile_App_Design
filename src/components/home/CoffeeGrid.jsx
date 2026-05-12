import CoffeeCard from './CoffeeCard'

function CoffeeGrid({ items }) {
  return (
    <div className="mx-auto mt-5 grid max-w-7xl grid-cols-2 gap-4 pb-28 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((item) => (
        <CoffeeCard key={item.id} coffee={item} />
      ))}
    </div>
  )
}

export default CoffeeGrid
