import React from "react";

const About = () => {
  return (
    <main className="bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">About Us</h1>

          <p className="mt-6 max-w-2xl mx-auto text-slate-400 leading-8">
            We help travelers discover incredible destinations, unforgettable
            experiences, and seamless journeys around the world.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
                alt="Travel"
                className="rounded-3xl w-full h-[450px] object-cover"
              />
            </div>

            <div>
              <span className="text-emerald-500 font-medium">Our Story</span>

              <h2 className="text-4xl font-bold mt-3">
                Creating Memorable Travel Experiences
              </h2>

              <p className="mt-6 text-slate-600 leading-8">
                Founded with a passion for exploration, Tour & Travel has helped
                thousands of travelers discover the beauty of the world. From
                tropical beaches to mountain adventures, we create journeys that
                leave lasting memories.
              </p>

              <p className="mt-4 text-slate-600 leading-8">
                Our mission is to make travel simple, enjoyable, and accessible
                for everyone by providing personalized services and carefully
                planned experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-5xl font-bold text-emerald-500">10K+</h3>
              <p className="mt-2 text-slate-500">Happy Travelers</p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-emerald-500">120+</h3>
              <p className="mt-2 text-slate-500">Destinations</p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-emerald-500">15+</h3>
              <p className="mt-2 text-slate-500">Years Experience</p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-emerald-500">24/7</h3>
              <p className="mt-2 text-slate-500">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center">Why Choose Us</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h3 className="text-xl font-semibold">Expert Planning</h3>
              <p className="mt-3 text-slate-600">
                Carefully designed itineraries for a stress-free travel
                experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h3 className="text-xl font-semibold">Best Destinations</h3>
              <p className="mt-3 text-slate-600">
                Explore the most popular and hidden gems around the world.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm">
              <h3 className="text-xl font-semibold">Trusted Support</h3>
              <p className="mt-3 text-slate-600">
                Dedicated customer support before, during, and after your trip.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
