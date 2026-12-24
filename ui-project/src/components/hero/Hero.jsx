// import React from 'react'
import Hero1 from "./Hero1";
import Hero2 from "./Hero2";

const Hero = () => {
  return (
    <div className="capitalize m-8 flex gap-8 align-middle justify-between h-[82vh] text-black p-4">
      <Hero1 />
      <Hero2 />
    </div>
  );
};

export default Hero;
