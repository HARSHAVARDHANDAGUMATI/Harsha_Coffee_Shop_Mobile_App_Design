function Description({ text }) {
  const shortText = `${text.slice(0, 102)}...`

  return (
    <section className="mt-4 md:mt-0">
      <h2 className="text-[16px] font-bold text-[#2f2d2c] md:text-[22px]">Description</h2>
      <p className="mt-1 text-[14px] leading-[1.6] text-[#9b9b9b] md:mt-3 md:text-[18px]">
        {text}
        <button type="button" className="ml-1 font-bold text-[#c67c4e] md:text-[18px]">
          Read More
        </button>
      </p>
    </section>
  )
}

export default Description
