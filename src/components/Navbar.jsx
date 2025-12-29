import { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
          scrolled ? "bg-blue-800" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between text-white">
          {/* logo we can paste here */}
          <div>
            <h1 className="font-bold text-lg">HELI-AI</h1>
            <p className="text-xs opacity-70">Spatial Data Engineering</p>
          </div>

          
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#">Home</a>
            <a href="#">Industries</a>
            <a href="#">Resources</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>

          {/* auth we can do */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="text-sm">Login</a>
            <button className="bg-red-500 px-4 py-2 rounded text-sm">
              Sign Up
            </button>
          </div>

         
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 bg-blue-900 text-white z-50 flex flex-col p-6 gap-6">
          <button className="self-end text-3xl" onClick={() => setOpen(false)}>
            ×
          </button>
          <a href="#">Home</a>
          <a href="#">Industries</a>
          <a href="#">Resources</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <button className="bg-red-500 py-2 rounded">Login</button>
        </div>
      )}
    </>
  );
};

export default Navbar;
