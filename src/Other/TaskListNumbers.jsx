import React from "react";

const TaskListNumbers = ({ data }) => {
  return (
    <div className="flex screen justify-between gap-4 mt-5">
      <div className=" w-[40%] py-6 px-9 bg-red-500 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCount.newTask}</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>
      <div className=" w-[40%] py-6 px-9 bg-blue-500 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCount.completed}</h2>
        <h3 className="text-xl font-medium">Completed</h3>
      </div>
      <div className=" w-[40%] py-6 px-9 bg-green-500 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCount.active}</h2>
        <h3 className="text-xl font-medium">Accepted Task</h3>
      </div>
      <div className=" w-[40%] py-6 px-9 bg-yellow-500 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCount.failed}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
