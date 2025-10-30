"use client"
import React from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"

const CraftedScreen = () => {
  const leftSlides = [
    {
      title: "INFRASTRUCTURE",
      img: "/testimonials/jogging.jpg",
      caption: "Landscaped greens and inviting community spaces",
    },
    {
      title: "COMMUNITY",
      img: "/testimonials/driveway.jpg",
      caption: "Spacious pathways and serene surroundings",
    },
  ]

  const rightSlides = [
    {
      title: "LIFESTYLE",
      img: "/testimonials/pool_player.jpg",
      caption: "Clubhouse with indoor and outdoor games",
    },
    {
      title: "RECREATION",
      img: "/testimonials/tennis.jpg",
      caption: "State-of-the-art sports and leisure facilities",
    },
  ]

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#1D4462] mb-4 tracking-wide">
          Crafted for your Distinct Lifestyle
        </h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-16">
          Opal County offers an unparalleled fusion of world-class infrastructure and refined, luxurious living.
        </p>

        {/* Two Separate Sliders */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Slider */}
          <div>
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              loop
              className="w-full"
            >
              {leftSlides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                    <h3 className="text-2xl font-medium text-[#1D4462] py-4 uppercase">
                      {slide.title}
                    </h3>
                    <div className="relative w-full h-[350px]">
                      <Image
                        src={slide.img}
                        alt={slide.title}
                        fill
                        className="object-cover rounded-t-xl"
                      />
                    </div>
                    <p className="p-4 text-gray-700">{slide.caption}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Right Slider */}
          <div>
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              loop
              className="w-full"
            >
              {rightSlides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                    <h3 className="text-2xl font-medium text-[#1D4462] py-4 uppercase">
                      {slide.title}
                    </h3>
                    <div className="relative w-full h-[350px]">
                      <Image
                        src={slide.img}
                        alt={slide.title}
                        fill
                        className="object-cover rounded-t-xl"
                      />
                    </div>
                    <p className="p-4 text-gray-700">{slide.caption}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CraftedScreen
