// import React from 'react'

const Hero1 = () => {
  return (
    <div className=" flex flex-col m-10 gap-14 justify-between w-[33%]">
      <div>
        <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-16 font-bold tracking-tight">
          prospective <span className="text-gray-500">customer</span> <br />
          segmentation
        </h1>
        <p className="text-[clamp(1rem,4vw,1.2rem)]  leading-8 mt-8 font-semibold text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
          facere minima, laboriosam nihil voluptas unde molestias odio iusto
          perferendis quis! Voluptatem, suscipit corporis.
        </p>
      </div>
      <div className="text-6xl">
        <i className="ri-arrow-right-up-line"></i>
      </div>
    </div>
  );
};

export default Hero1;
