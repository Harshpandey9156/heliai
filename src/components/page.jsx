import { FaLock, FaChartBar, FaPaperPlane } from "react-icons/fa";

const Page2 = () => {
  return (
    <section className="w-full bg-white pt-[160px] pb-[160px] font-[Montserrat]">
      <div className="max-w-[1300px] mx-auto px-8">

        {/* HEADER */}
        <div className="text-center mb-[130px]">
          <h2 className="text-[28px] font-medium leading-[1.75] text-slate-900 max-w-[1100px] mx-auto">
            An AI Powered geospatial visualization & Analytics platform for
            spatial data engineering that lets you get InSite from your
            geospatial data, perform powerful analytics, share and publish maps
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-[44px]">

          {/* CARD 1 */}
          <div className="bg-white p-[44px] rounded-[16px] shadow-[0_25px_55px_rgba(0,0,0,0.08)]">
            <div className="w-[56px] h-[56px] rounded-full flex items-center justify-center mb-[22px] text-white text-[22px] bg-[#f72585]">
              <FaLock />
            </div>

            <h3 className="text-[22px] font-semibold text-slate-900 mb-[18px]">
              Easier to use data visualization
            </h3>

            <p className="text-[16px] text-slate-500 leading-[1.8]">
              Enable a 3D multivariate visualization platform for customers data
              to get the business insights
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white p-[44px] rounded-[16px] shadow-[0_25px_55px_rgba(0,0,0,0.08)]">
            <div className="w-[56px] h-[56px] rounded-full flex items-center justify-center mb-[22px] text-white text-[22px] bg-[#2ecc71]">
              <FaChartBar />
            </div>

            <h3 className="text-[22px] font-semibold text-slate-900 mb-[18px]">
              Reports & Automation tool
            </h3>

            <p className="text-[16px] text-slate-500 leading-[1.8]">
              Generate reports and display the data in the form of rows and
              columns with rule criteria.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white p-[44px] rounded-[16px] shadow-[0_25px_55px_rgba(0,0,0,0.08)]">
            <div className="w-[56px] h-[56px] rounded-full flex items-center justify-center mb-[22px] text-white text-[22px] bg-[#f4c430]">
              <FaPaperPlane />
            </div>

            <h3 className="text-[22px] font-semibold text-slate-900 mb-[18px]">
              Route Planner
            </h3>

            <p className="text-[16px] text-slate-500 leading-[1.8]">
              No matter how many locations you have to visit, with HeliAI you can
              automate the shortest and time efficient route for your business.
            </p>
          </div>

        </div>

        {/* CTA spacer */}
        <div className="mt-[120px]" />
      </div>
    </section>
  );
};

export default Page2;
