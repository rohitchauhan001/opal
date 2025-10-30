import Image from 'next/image'
import React from 'react'

const LandScreen = () => {
  const points = [
    "India’s first Greenfield Smart City under DMIC",
    "Billions in government infrastructure investment",
    "Strong potential for long-term appreciation",
  ]

  return (
    <section className="w-full bg-[#1D4462] py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-6">
        {/* Left Section - Image */}
        <div className="flex-1">
          <Image
            src="/land.png"
            alt="Dholera Landscape"
            width={800}
            height={600}
            priority
            className="w-full h-auto rounded-2xl shadow-lg object-cover hover:scale-[1.02] transition-transform duration-500"
          />
        </div>

        {/* Right Section - Content */}
        <div className="flex-1 text-white space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight font-serif">
            Why Invest in <span className="text-emerald-400">Dholera</span>
          </h2>

          <ul className="space-y-4">
            {points.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6 text-emerald-400 mt-1"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-lg">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default LandScreen
