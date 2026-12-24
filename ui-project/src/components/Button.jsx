const Button = ({ text, icon }) => {
  return (
    <button
      type="button"
      className={`group flex w-[60%] max-w-full cursor-pointer items-center text-center justify-between gap-2 rounded-full p-1.5 pl-5 text-white shadow-[0_0_16px_rgba(74,92,209,0.35)] transition-all duration-300 hover:bg-[#5568e3] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400`}
    >
      <span className="truncate capitalize text-[clamp(1rem,4vw,1.2rem)] font-medium tracking-wide  ">
        {text}
      </span>

      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-out group-hover:translate-x-0.5 sm:h-10 sm:w-10">
        {icon}
      </span>
    </button>
  );
};

export default Button;
