'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  const [showModal, setShowModal] = useState(false)

  const NavItems = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Project", url: "/project" },
    { name: "Location", url: "/location" },
  ]

  return (
    <>
      {/* Navbar */}
      <header className="w-full py-1 bg-white backdrop-blur-md fixed top-0 z-50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Opal Logo" width={120} height={40} priority />
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            {NavItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.url}
                  className="hover:text-black transition-colors duration-200 uppercase"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Enquire Button */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1D4462] text-white py-3 px-5 rounded-sm text-sm hover:bg-gray-900 transition-colors duration-200 cursor-pointer"
          >
            Enquire Now
          </button>
        </nav>
      </header>

      {/* Enquire Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30  flex items-center justify-center z-50  backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl shadow-lg w-[90%] max-w-md mx-auto p-8 animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-black hover:bg-gray-200 rounded-full p-1 transition"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-serif text-center mb-6 text-[#1D4462]">
              Contact Us
            </h2>

            {/* Form */}
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                className="border-b border-gray-300 focus:border-[#1D4462] outline-none py-2 px-1 transition"
              />
              <input
                type="email"
                placeholder="Email"
                className="border-b border-gray-300 focus:border-[#1D4462] outline-none py-2 px-1 transition"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="border-b border-gray-300 focus:border-[#1D4462] outline-none py-2 px-1 transition"
              />
              <textarea
                placeholder="Message"
                rows={3}
                className="border-b border-gray-300 focus:border-[#1D4462] outline-none py-2 px-1 transition resize-none"
              ></textarea>

              {/* Submit */}
              <button
                type="submit"
                className="mt-4 bg-[#1D4462] text-white py-3 rounded-md hover:bg-[#16344d] transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

export default Navbar
