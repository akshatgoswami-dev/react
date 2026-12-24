// import React from 'react'
// import Hero1 from "./Hero1";
import img1 from "../images/img1.avif";
import img2 from "../images/img2.avif";
import img3 from "../images/img-3.avif";
import Card from "../card";

const Hero2 = () => {
  return (
    <div className="flex gap-10 justify-center w-[90%]">
      <Card
        img={img1}
        alt="a small deck with mountains visible far ahead"
        content="prime customers, that have access to bank credit and are satisfied with the current product."
      />
      <Card img={img3} />
      <Card img={img2} />
      {/* <div className="relative">
        <img
          src={img1}
          className="block w-100 h-180 object-cover rounded-4xl"
          alt="a small deck with mountains visible far ahead"
        />
        <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white font-semibold text-black">
          1
        </span>
        <div className="absolute bottom-50 left-6 right-6 flex flex-col gap-5r">
          <p className="font-semibold text-white ">
            prime customers, that have access to bank credit and are satisfied
            with the current product.
          </p>
        </div>
      </div>
      <div className="relative">
        <img
          className="block w-100 h-180 object-cover rounded-4xl"
          src={img3}
          alt="3 people decorating a wall for christmas"
        />
        <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white font-semibold text-black">
          2
        </span>
      </div>
      <div className="relative">
        <img
          className="block w-100 h-180 object-cover rounded-4xl"
          src={img2}
          alt="a girl standing in snow posing for a photo"
        />
        <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white font-semibold text-black">
          3
        </span>
      </div> */}
    </div>
  );
};

export default Hero2;
