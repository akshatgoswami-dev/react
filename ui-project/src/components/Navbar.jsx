// import React from 'react'
import Hero from "./hero/Hero";

const Navbar = () => {
  return (
    <div>
      <div className="bg-white font-mono tracking-widest h[100vh] m-10 flex justify-between uppercase">
        <h2 className="bg-black text-white font-bold px-4 py-3 rounded-full">
          Target audience
        </h2>
        <h2 className="bg-gray-100 font-medium px-4 py-3 rounded-full">
          <i className="ri-corner-left-down-line"></i> digital banking platform
        </h2>
      </div>

      <Hero />
    </div>
  );
};

export default Navbar;
