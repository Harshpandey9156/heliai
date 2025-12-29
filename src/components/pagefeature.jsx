const PageFeatures = () => {
  return (
    <>
      {/* ===================== */}
      {/* 1️⃣ DARK FEATURE SECTION (FIRST) */}
      {/* ===================== */}
      <section className="bg-gradient-to-r from-black via-purple-900 to-black text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* TOP TABS */}
          <div className="flex flex-wrap gap-8 text-xs uppercase tracking-wide border-b border-white/20 pb-4 mb-16">
            <span className="border-b-2 border-white pb-2">
              Easier to use data visualization
            </span>
            <span className="opacity-70">Route Planner</span>
            <span className="opacity-70">Advanced Geoprocessing Tools</span>
            <span className="opacity-70">One-click ML Driven Models</span>
            <span className="opacity-70">Reports & Automation Tools</span>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src="public/Advance_Visualisation.png"
                alt="Visualization"
                className="w-[520px] h-[360px] object-contain"
              />
            </div>

            {/* TEXT */}
            <div>
              <h2 className="text-3xl font-semibold mb-6">
                Easier to use Data Visualization
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Revolutionize the way you visualize and analyze data with
                HeliAI. Our intuitive platform makes it easy to create beautiful
                maps and powerful visual analytics.
                <br />
                <br />
                Even with little experience, gain insights faster and make
                confident data-driven decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT IMAGE */}
        <img
          src="public/abc.png"
          alt="Visualization"
          className="w-[520px] h-[660px] object-contain"
        />

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl font-semibold mb-10">Why choose us?</h2>

          <div className="space-y-6">
            {[
              {
                title: "Data Privacy and Security",
                desc: "Enterprise IT regulations are met in terms of data privacy and security. Complies with all data protection standards.",
              },
              { title: "Performance" },
              { title: "Scalability" },
              { title: "Customizability" },
              { title: "Affordability" },
            ].map((item, i) => (
              <div key={i} className="border-b pb-5 flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-800 text-white flex items-center justify-center text-sm">
                  i
                </div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  {item.desc && (
                    <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PageFeatures;
