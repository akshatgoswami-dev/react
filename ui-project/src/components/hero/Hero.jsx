// import React from 'react'
import Hero1 from "./Hero1";
import Hero2 from "./Hero2";

const Hero = () => {
  return (
    <div className="capitalize m-12 mt-2 flex gap-8 align-middle justify-between h-[80vh] text-black">
      <Hero1 />
      <Hero2 />
    </div>
  );
};

export default Hero;
