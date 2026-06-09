import React from "react";

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-[90vh] bg-slate-950 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-5 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <span className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm">
                Explore The World
              </span>

              <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">
                Discover Your Next
                <span className="text-emerald-500 block">Adventure</span>
              </h1>

              <p className="text-slate-400 mt-6 max-w-xl leading-8">
                Experience breathtaking destinations, luxury stays, and
                unforgettable journeys crafted for modern travelers.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <button className="px-7 py-3 bg-emerald-500 rounded-lg font-medium hover:bg-emerald-600 transition">
                  Start Exploring
                </button>

                <button className="px-7 py-3 border border-slate-700 rounded-lg hover:border-emerald-500 transition">
                  View Tours
                </button>
              </div>

              {/* Stats */}
              <div className="flex gap-10 mt-12">
                <div>
                  <h3 className="text-3xl font-bold">10K+</h3>
                  <p className="text-slate-500">Travelers</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">120+</h3>
                  <p className="text-slate-500">Destinations</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">4.9★</h3>
                  <p className="text-slate-500">Reviews</p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                alt="Travel"
                className="rounded-3xl h-[550px] w-full object-cover"
              />

              <div className="absolute bottom-6 left-6 bg-white text-black p-4 rounded-2xl shadow-lg">
                <h3 className="font-semibold">Bali, Indonesia</h3>
                <p className="text-sm text-gray-500">
                  Most Popular Destination
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center">
            Popular Destinations
          </h2>

          <p className="text-center text-slate-500 mt-4">
            Handpicked places loved by travelers worldwide.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl shadow-lg group"
              >
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                  alt=""
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold">Tropical Paradise</h3>

                  <p className="text-slate-500 mt-2">
                    Experience stunning beaches and luxury resorts.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
