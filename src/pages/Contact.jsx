import React from "react";

const Contact = () => {
  return (
    <main className="bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">Contact Us</h1>

          <p className="mt-6 max-w-2xl mx-auto text-slate-400 leading-8">
            Have questions about your next trip? We're here to help you plan the
            perfect travel experience.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side */}
            <div>
              <span className="text-emerald-500 font-medium">Get In Touch</span>

              <h2 className="text-4xl font-bold mt-3">
                Let's Plan Your Next Adventure
              </h2>

              <p className="mt-6 text-slate-600 leading-8">
                Our travel experts are ready to assist you with tour packages,
                destination recommendations, hotel bookings, and travel
                planning.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center text-xl">
                    📍
                  </div>

                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-slate-500">Prayagraj, Uttar Pradesh</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center text-xl">
                    📞
                  </div>

                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-slate-500">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center text-xl">
                    ✉️
                  </div>

                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-slate-500">contact@tourtravel.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="bg-white rounded-3xl shadow-sm p-8">
              <h3 className="text-2xl font-bold mb-6">Send Message</h3>

              <form className="space-y-5">
                <div>
                  <label className="block mb-2 font-medium">Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Subject</label>

                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Message</label>

                  <textarea
                    rows="5"
                    placeholder="Write your message..."
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none resize-none focus:border-emerald-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
