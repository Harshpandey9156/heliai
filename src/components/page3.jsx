import { useEffect, useState } from "react";
import { FaGlobe, FaCog, FaDatabase } from "react-icons/fa";

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const Page3 = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll phases (clean & predictable)
  const phase1 = clamp(scroll - 300, 0, 280);
  const phase2 = clamp(scroll - 800, 0, 280);
  const phase3 = clamp(scroll - 1300, 0, 280);

  return (
    <section className="h-[240vh] bg-white">
      <div className="sticky top-[120px] h-[80vh] flex flex-col items-center justify-center gap-[90px]">

        {/* CIRCLE 1 */}
        <div
          className="w-[320px] h-[320px] rounded-full bg-[#0b3aa4]
                     flex flex-col items-center justify-center
                     text-white text-center
                     transition-transform duration-150 ease-out"
          style={{ transform: `translateY(-${phase1}px)` }}
        >
          <FaGlobe className="text-[48px] mb-3" />
          <p className="text-[15px] opacity-90">
            Socio-Demographics Data
          </p>
        </div>

        {/* CIRCLE 2 */}
        <div
          className="w-[320px] h-[320px] rounded-full bg-[#0b3aa4]
                     flex flex-col items-center justify-center
                     text-white text-center
                     transition-transform duration-150 ease-out"
          style={{ transform: `translateY(-${phase2}px)` }}
        >
          <FaCog className="text-[48px] mb-3" />
          <h3 className="text-[20px] font-semibold mb-1">
            Heli Engine
          </h3>
          <span className="text-[14px] opacity-90">
            200+ Geospatial APIs
          </span>
        </div>

        {/* CIRCLE 3 */}
        <div
          className="w-[320px] h-[320px] rounded-full bg-[#0b3aa4]
                     flex flex-col items-center justify-center
                     text-white text-center
                     transition-transform duration-150 ease-out"
          style={{ transform: `translateX(${phase3}px)` }}
        >
          <FaDatabase className="text-[48px] mb-3" />
          <h3 className="text-[20px] font-semibold mb-1">
            Heli Bucket
          </h3>
          <span className="text-[14px] opacity-90">
            On-premise & Cloud
          </span>
        </div>

      </div>
    </section>
  );
};

export default Page3;
