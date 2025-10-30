"use client"
import Image from "next/image"

const LocationScreen = () => {
  const aboutLocation = [
    "Adjacent to Dholera SIR",
    "Connected to Dholera International Airport and Ahmedabad Expressway",
    "Close to upcoming industrial and commercial hubs",
    "Blackbuck National Park nearby, blending nature with development",
  ]

  return (
    <section className="w-full py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16">
        {/* Left Section */}
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif">
            Location <span className="text-emerald-600">Advantage</span>
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed max-w-xl">
            Dhadhodar stands as a beacon of untapped potential, where the natural
            landscape harmonizes with forward-thinking development.
          </p>

          <ul className="space-y-4">
            {aboutLocation.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3  p-4 rounded-2xl 0"
              >
                <div className=" ">
                  <Image
                    src="/icon.png"
                    alt="Opal Icon"
                    width={62}
                    height={62}
                    className="object-contain "
                  />
                </div>
                <p className="text-gray-800 text-xl">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex-1">
          <Image
            src="/map.jpg"
            alt="Location Map"
            width={1000}
            height={1000}
            priority
            className="w-full h-auto rounded-3xl  hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  )
}

export default LocationScreen
