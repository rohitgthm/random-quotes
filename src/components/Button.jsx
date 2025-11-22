import React from "react";

const Button = ({ feedback, loadData }) => {
  return (
    <div className="w-[40%] text-center my-2">
      <button
        onClick={loadData}
        className="bg-sky-500 hover:bg-sky-500/50 transition-all cursor-pointer border-0 outline-0 p-5 w-fit rounded-md text-xl text-zinc-800"
      >
        Generate
      </button>
      <div className="mt-5">
        <span className="text-xl text-green-500"> {feedback} </span>
      </div>
    </div>
  );
};

export default Button;
