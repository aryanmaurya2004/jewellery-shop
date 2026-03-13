import React from 'react'


const collections = [
  {
    title: 'Bridal Jewellery',
    tag: 'BESTSELLER',
    bg: 'bg-[#3d2b1f]', // Deep Bronze/Brown
    span: 'md:row-span-2 md:col-span-1',
    icon: '💍'
  },
  {
    title: 'Diamond Rings',
    tag: 'NEW ARRIVAL',
    bg: 'bg-[#1a202c]', // Dark Blue/Grey
    span: 'col-span-1',
    icon: '💎'
  },
  {
    title: 'Pearl Collection',
    tag: 'EXCLUSIVE',
    bg: 'bg-[#2d213f]', // Deep Purple
    span: 'col-span-1',
    icon: '📿'
  },
  {
    title: 'Emerald Earrings',
    tag: 'TRENDING',
    bg: 'bg-[#062c1d]', // Deep Green
    span: 'col-span-1',
    icon: '✨'
  },
  {
    title: 'Gold Necklaces',
    tag: 'LIMITED',
    bg: 'bg-[#332b12]', // Deep Gold/Olive
    span: 'col-span-1',
    icon: '👑'
  }
];

const Collection = () => {
  return (

  <div className="bg-black text-white min-h-screen font-serif">
      {/* Header Section */}
      <header className="py-10 text-center">
        <h2 className="text-3xl md:text-5xl font-light">
          OUR <span className="italic text-yellow-500">Collections</span>
        </h2>
        <div className="flex justify-center items-center mt-4">
          <div className="h-[1px] w-20 bg-yellow-700"></div>
          <div className="mx-2 w-2 h-2 rotate-45 bg-yellow-600"></div>
          <div className="h-[1px] w-20 bg-yellow-700"></div>
        </div>
      </header>

      {/* Grid Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 h-auto md:h-[600px]">
          {collections.map((item, index) => (
            <div
              key={index}
              className={`${item.bg} ${item.span} relative group overflow-hidden cursor-pointer flex flex-col justify-end p-8 transition-all duration-500 hover:brightness-110`}
            >
              {/* Radial Gradient Overlay for that 'Glow' effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-50"></div>
              
              {/* Icon Placeholder */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl opacity-20 group-hover:opacity-40 transition-opacity">
                {item.icon}
              </div>

              {/* Text Content */}
              <div className="relative z-10">
                <p className="text-[10px] tracking-[0.2em] text-yellow-500 mb-1 uppercase font-sans font-bold">
                  {item.tag}
                </p>
                <h3 className="text-xl md:text-2xl tracking-wide uppercase leading-tight">
                  {item.title.split(' ')[0]} <br /> {item.title.split(' ')[1]}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </main>
      </div>
  );
};

export default Collection;