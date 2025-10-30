"use client"

const ContactForm = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-5xl mx-auto text-center px-6">
        {/* Heading */}
        <h2 className="text-3xl font-serif md:text-4xl font-semibold mb-4 tracking-wide">
          GET IN TOUCH
        </h2>
        <p className="text-gray-600 text-lg mb-12">
          If you would like to know more details or something specific, feel free to contact us. <br />
          Our site representative will give you a call back.
        </p>

        {/* Form Container */}
        <div className="bg-white shadow-2xl rounded-xl p-10 md:p-14">
          <form className="space-y-8">
            {/* Name, Email, Phone Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <input
                type="text"
                placeholder="Name"
                className="border-b border-gray-400 focus:outline-none focus:border-[#1D4462] p-2 placeholder-gray-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="border-b border-gray-400 focus:outline-none focus:border-[#1D4462] p-2 placeholder-gray-500"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="border-b border-gray-400 focus:outline-none focus:border-[#1D4462] p-2 placeholder-gray-500"
              />
            </div>

            {/* Message Box */}
            <textarea
              rows={4}
              placeholder="Message"
              className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1D4462] p-2 placeholder-gray-500"
            ></textarea>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#1D4462] text-white px-6 py-2 font-medium border border-[#1D4462] hover:bg-transparent hover:text-[#1D4462] transition-all duration-300 shadow-sm"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
