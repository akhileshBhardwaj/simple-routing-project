import React from "react";

const blogs = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Top 10 Beaches To Visit This Summer",
    date: "June 09, 2026",
    desc: "Discover stunning beaches with crystal-clear water and unforgettable views.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    title: "Best Mountain Destinations For Adventure Lovers",
    date: "June 05, 2026",
    desc: "Explore breathtaking mountain ranges and thrilling outdoor activities.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
    title: "How To Travel On A Budget In 2026",
    date: "May 28, 2026",
    desc: "Smart tips and tricks to make your dream trip affordable and memorable.",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Hidden Gems Every Traveler Should Explore",
    date: "May 20, 2026",
    desc: "Unique destinations away from the crowds waiting to be discovered.",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60",
    title: "Travel Essentials You Should Never Forget",
    date: "May 15, 2026",
    desc: "A complete checklist for a smooth and stress-free travel experience.",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    title: "Top Cities For Digital Nomads",
    date: "May 10, 2026",
    desc: "The best places to work remotely while exploring the world.",
  },
];

const Blog = () => {
  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">
            Travel Blog
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-slate-400">
            Travel tips, destination guides, adventure stories, and
            everything you need for your next journey.
          </p>
        </div>
      </section>

      {/* Blogs */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-60 w-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-sm text-emerald-500 font-medium">
                  {blog.date}
                </span>

                <h2 className="text-xl font-bold mt-2">
                  {blog.title}
                </h2>

                <p className="text-slate-500 mt-3">
                  {blog.desc}
                </p>

                <button className="mt-5 text-emerald-500 font-semibold hover:text-emerald-600">
                  Read More →
                </button>
              </div>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
};

export default Blog;