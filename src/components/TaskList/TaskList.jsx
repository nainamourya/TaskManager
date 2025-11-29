import React from "react";

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="flex justify-start items-center gap-4 h-[300px] w-full mt-10 py-5 flex-nowrap overflow-x-auto"
    >
      <div className="shrink-0 h-full w-[300px] bg-red-500 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-gray-700 px-3 py-1">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          autem dolorem quibusdam nihil beatae sequi!
        </p>
      </div>
      <div className="shrink-0 h-full w-[300px] bg-blue-500 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-800 px-3 py-1">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          autem dolorem quibusdam nihil beatae sequi!
        </p>
      </div>
      <div className="shrink-0 h-full w-[300px] bg-green-500 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-800 px-3 py-1">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          autem dolorem quibusdam nihil beatae sequi!
        </p>
      </div>
      <div className="shrink-0 h-full w-[300px] bg-yellow-500 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-800 px-3 py-1">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          autem dolorem quibusdam nihil beatae sequi!
        </p>
      </div>
      <div className="shrink-0 h-full w-[300px] bg-emerald-400 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-800 px-3 py-1">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">make a Youtube video</h2>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          autem dolorem quibusdam nihil beatae sequi!
        </p>
      </div>
    </div>
  );
};

export default TaskList;
