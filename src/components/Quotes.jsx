import React from "react";

const Quotes = ({ currentQuote }) => {
  return (
    <div className="w-[40%] h-[50%] mt-1 p-5 rounded-md  border bg-sky-50/50 flex flex-col justify-between items-baseline gap-10 max-sm:w-[80%] max-sm:text-sm">
      <p className="text-md text-black font-mono font-semibold">
        {currentQuote?.text}
      </p>
      <span className="text-md italic text-shadow-2xl font-mono font-semibold text-blue-800">
        ~ {currentQuote?.author}
      </span>
    </div>
  );
};

export default Quotes;
