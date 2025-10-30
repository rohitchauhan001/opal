"use client"
import Image from "next/image"
import Link from "next/link"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { FiPhone, FiMapPin } from "react-icons/fi"

const Footer = () => {
  return (
    <footer
      className="w-full text-white bg-cover min-h-screen bg-center flex justify-start items-end bg-no-repeat"
      style={{ backgroundImage: "url('/footer-img.png')" }}
    >
      {/* Overlay for readability */}
      <div className=" backdrop-blur-[1px]  w-full">
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Section */}
          <div className="space-y-5">
            <Image
              src="/logo.png"
              alt="Opal County"
              width={160}
              height={60}
              priority
              className="object-contain"
            />
            <p className="text-gray-200 leading-relaxed text-base">
              Enquire today to secure exclusive updates and be among the first to discover
              the opportunities at <span className="text-emerald-400">Opal County</span>.
              Take the first step toward owning a future-ready property in Gujarat's most
              promising growth corridor.
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Useful Links</h3>
            <ul className="space-y-3 text-gray-200">
              {["Home", "About", "Projects"].map((link, index) => (
                <li key={index}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Follow Us</h3>
            <div className="flex items-center gap-4">
              {[
                { icon: <FaFacebookF />, href: "#" },
                { icon: <FaXTwitter />, href: "#" },
                { icon: <FaLinkedinIn />, href: "#" },
                { icon: <FaInstagram />, href: "#" },
                { icon: <FaYoutube />, href: "#" },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-emerald-500 transition-all duration-300 text-lg"
                >
                  {item.icon}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 text-gray-300">
              <FiPhone className="text-emerald-400 w-5 h-5" />
              <span>777XXXXXX</span>
            </div>

            <div className="flex items-start gap-3 text-gray-300">
              <FiMapPin className="text-emerald-400 w-5 h-5 mt-1" />
              <span>
                Corporate Office: XXX, Sector XX, <br /> .........
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#0b1b29]/90 py-4 text-center text-sm text-gray-400 border-t border-white/10">
          © 2025 <span className="text-white font-medium">Opal County</span> project. | All
          rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
