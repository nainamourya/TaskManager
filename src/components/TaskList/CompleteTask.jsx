import React from "react";

const CompleteTask = () => {
  return (
    <div className="shrink-0 h-full w-[300px] bg-green-500 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-800 px-3 py-1">High</h3>
        <h4 className="text-sm">20 Feb 2024</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
      <p className="text-sm mt-2">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti autem
        dolorem quibusdam nihil beatae sequi!
      </p>
      <div className="mt-2">
        <button className="w-full">Complete</button>
      </div>
    </div>
  );
};

export default CompleteTask;
