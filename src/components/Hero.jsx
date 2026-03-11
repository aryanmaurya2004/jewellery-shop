import React from 'react'

const Hero = () => {
  return ( 
    <>
    <section className="relative min-h-screen bg-black text-[#d4af37] flex flex-col items-center justify-center text-center px-6">

      {/* Top small text */}
      <p className="  tracking-[0.4em] text-xs text-[#c6a16e] mb-3">
        THE ART OF FINE JEWELLERY
      </p>

      {/* Big background title */}
      <h1 className="  absolute top-24 text-[180px] md:text-[260px] font-semibold opacity-35 select-none mb-8">
        AURA
      </h1>

      {/* Main heading */}
      <h2 className="text-4xl md:text-6xl font-light italic text-[#d8d0c5] mb-12">
        Where Gold Meets Soul
      </h2>

      {/* description */}
      <p className="max-w-xl text-sm md:text-base text-[#a08d6c] leading-7 mb-16">
        Handcrafted jewellery that tells your story — each piece forged
        with centuries-old tradition and contemporary elegance.
      </p>

      {/* buttons */}
      <div className="flex gap-6 flex-wrap justify-center">
        <button className="bg-[#c6a16e] text-black px-10 py-3 tracking-[0.3em] text-xs hover:opacity-90 transition">
          EXPLORE COLLECTION
        </button>

        <button className="border border-[#c6a16e] px-10 py-3 tracking-[0.3em] text-xs hover:bg-[#c6a16e] hover:text-black transition">
          OUR STORY
        </button>
      </div>

      {/* scroll text */}
      <div className="absolute bottom-10 flex flex-col items-center text-[#8c7a55]">
        <span className="tracking-[0.4em] text-xs">SCROLL</span>
        <div className="w-[1px] h-12 bg-[#8c7a55] mt-2"></div>
      </div>
    </section>
  
    </>
  )
}

export default Hero