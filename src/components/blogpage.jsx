const blogs = [
  {
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d",
    tag: "Logistics",
    date: "Aug 1, 2022",
    title:
      "Delineating supply chain management using geospatial knowledge",
  },
  {
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    tag: "Retail",
    date: "Jun 9, 2022",
    title: "Maximizing ROI through Geomarketing in Retail",
  },
  {
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    tag: "Logistics",
    date: "May 20, 2022",
    title: "Driving intelligence solution for the automotive industry",
  },
  {
    image: "https://images.unsplash.com/photo-1560472355-536de3962603",
    tag: "Banking",
    date: "May 11, 2022",
    title: "Driving Site Suitability Using HeliAI",
  },
];

export default function BlogPage() {
  return (
    <section className="w-full bg-white py-20">
      {/* ---------- BLOGS SECTION ---------- */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14">
          Inspiring change, one blog at a time
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {blogs.map((blog, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <p className="mt-4 text-sm text-gray-500">
                {blog.tag} • {blog.date}
              </p>

              <h3 className="mt-2 text-lg font-semibold leading-snug">
                {blog.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- CTA SECTION ---------- */}
      <div className="max-w-6xl mx-auto px-6 mt-28">
        <div className="relative bg-blue-700 rounded-[40px] px-10 py-20 overflow-hidden text-center text-white">
          {/* Yellow shape */}
          <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-yellow-400 rounded-full" />

          {/* Decorative white lines */}
          <div className="absolute top-12 right-16 w-40 h-40 border-4 border-white rounded-full opacity-40" />
          <div className="absolute top-24 right-8 w-28 h-28 border-4 border-white rounded-full opacity-40" />

          <h2 className="relative z-10 text-4xl md:text-5xl font-bold mb-10">
            Sign up and improve your <br /> business easily
          </h2>

          <button className="relative z-10 px-8 py-3 border border-white rounded-md hover:bg-white hover:text-blue-700 transition">
            Request A Demo
          </button>
        </div>
      </div>
    </section>
  );
}
