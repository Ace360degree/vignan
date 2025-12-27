export default function ContactForm() {
  return (
    <section
      id="contact-form"
      className="relative w-full bg-[#021B3A] bg-gradient-to-b from-[#021B3A] to-[#032C52] py-20 px-6 md:px-12 lg:px-20 text-white overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#D7B264] mb-4">
          Enquire Now:
        </h2>
        <p className="text-gray-300 mb-10 text-sm md:text-base">
          Have a requirement? Share your details, and our team will get back to you promptly.
        </p>

        {/* === Form === */}
        <form className="space-y-6">
          {/* First & Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name"
              className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
            />
          </div>

          {/* Phone & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Phone"
              className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
            />
          </div>

          {/* Company Name */}
          <input
            type="text"
            placeholder="Company Name"
            className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
          />

          {/* Message */}
          <textarea
            rows="4"
            placeholder="Message"
            className="w-full p-3 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D7B264]"
          ></textarea>

          {/* Checkbox */}
          <div className="flex items-center justify-start gap-3 text-sm text-gray-400">
            <input
              type="checkbox"
              id="privacy"
              className="accent-[#D7B264] w-4 h-4"
            />
            <label htmlFor="privacy">
              I have read and I agree to the terms of the{" "}
              <a href="#" className="text-[#D7B264] underline hover:text-yellow-400">
                Privacy Policy
              </a>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="theme-btn tracking-widest"
          >
            GET IN TOUCH!
          </button>
        </form>
      </div>
    </section>
  );
}
