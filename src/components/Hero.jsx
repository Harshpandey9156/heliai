const Hero = () => {
  return (
    <section className="relative w-screen h-screen overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover blur-[1.5px] brightness-90 scale-105"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/75 via-black/55 via-black/25 to-black/10" />

      {/* Content */}
      <div className="relative z-[2] max-w-[760px] text-white pl-[120px] top-1/2 -translate-y-1/2">
        <h1 className="text-[91px] font-semibold leading-[1.15]">
          Streamlining Geospatial AI
        </h1>

        <p className="mt-6 text-[28px] font-normal leading-[1.8] max-w-[650px]">
          Make smarter decisions with next-gen location analytics powered by AI
        </p>

        <div className="mt-10 flex gap-5">
          <button className="bg-[#ff4d4d] px-7 py-3.5 rounded-md font-semibold">
            Start Free Trial
          </button>

          <button className="bg-[#1f4fd8] px-7 py-3.5 rounded-md font-semibold">
            Discover More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
