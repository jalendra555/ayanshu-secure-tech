export default function Contact() {
  return (
    <section id="contact" className="py-20 border-t border-slate-800">
      <h2 className="text-3xl font-semibold">Contact Us</h2>
      <p className="mt-3 text-slate-300 max-w-2xl">
        Have a cybersecurity challenge or need a professional assessment?
        Reach out to us and we’ll get back to you shortly.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-10">
        {/* Contact Details */}
        <div>
          <h3 className="text-xl font-medium">Get in Touch</h3>
          <p className="mt-3 text-slate-300">
            Email: <span className="text-cyan-400">security@example.com</span>
          </p>
          <p className="mt-2 text-slate-300">
            Phone: <span className="text-cyan-400">+971 52 303 2055</span>
          </p>
          <p className="mt-2 text-slate-300">
            Location: <span className="text-cyan-400">Dubai, UAE</span>
          </p>

          <p className="mt-6 text-slate-400 text-sm">
            Working Hours:
            <br /> Sunday – Friday: 9:00 AM – 6:00 PM
          </p>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-md bg-slate-900 border border-slate-700 text-white"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-md bg-slate-900 border border-slate-700 text-white"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full p-3 rounded-md bg-slate-900 border border-slate-700 text-white"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-3 rounded-md bg-slate-900 border border-slate-700 text-white"
          ></textarea>

          <button
            type="submit"
            className="px-6 py-3 bg-cyan-500 text-black font-medium rounded-md hover:bg-cyan-400 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
