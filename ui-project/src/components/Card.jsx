// import React from 'react'

const card = ({ img, alt, content }) => {
  return (
    <div>
      <div className="relative">
        <img
          src={img}
          className="block w-100 h-180 object-cover rounded-4xl"
          alt={alt}
        />
        <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white font-semibold text-black">
          1
        </span>
        <div className="absolute bottom-50 left-6 right-6 flex flex-col gap-5r">
          <p className="font-semibold text-white z-1000">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default card;
