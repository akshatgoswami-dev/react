import Button from "./Button";

const Card = ({ img, alt, content, number, btnText, btnColor }) => {
  return (
    <div className="relative w-1/3">
      <img
        className="absolute inset-0 h-full object-cover object-center   rounded-4xl"
        src={img}
        alt={alt}
      />

      <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white font-semibold text-black">
        {number}
      </span>

      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent rounded-4xl" />
      <div className=" absolute bottom-10 left-6 right-6 flex flex-col justify-between gap-8 items-center">
        <p className="font-semibold text-[clamp(1rem,3vw,1.5rem)] tracking-[1.2px] text-white z-1000 leading-9">
          {content}
        </p>

        {/* <div>
          <button className="text-white bg-blue-700 text-[clamp(1rem,3vw,1.7rem)] mt-2 px-4 py-4">
            {btn}
          </button>

        </div> */}
        <Button
          text={btnText}
          color={btnColor}
          icon={<i class="ri-arrow-right-line"></i>}
        />
      </div>
    </div>
  );
};

export default Card;
