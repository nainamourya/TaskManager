import React from 'react'

const CreateTask = () => {
  return (
 
      <div className="mt-10">
        <form className="flex flex-wrap bg-cyan-900 items-start justify-between p-10 rounded-sm">
          <div className="w-1/2">
            <div>
              <h3 className="text-xl font-semibold text-gray-300 mb-1 tracking-wide">
                Task Title
              </h3>
              <input
                className="text-sm py-4 px-2 w-4/5 rounded outline-none bg-transparent border-2"
                type="text"
                name=""
                id=""
                placeholder="make ui design"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-300 mb-1 mt-2 tracking-wide">
                Date
              </h3>
              <input
                className="text-sm py-4 px-2 w-4/5 rounded outline-none bg-transparent border-2"
                type="date"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-300 mb-1 mt-2 tracking-wide">
                Asign To
              </h3>
              <input
                className="text-sm py-4 px-2 w-4/5 rounded outline-none bg-transparent border-2"
                type="text"
                placeholder="Employee Name"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-300 mb-1  mt-2 tracking-wide">
                Categarory
              </h3>
              <input
                className="text-sm py-4 px-2 w-4/5 rounded outline-none bg-transparent border-2"
                type="text"
                placeholder="Design,Dev,etc"
              />
            </div>
          </div>

          <div className="w-1/2">
            <h3 className="text-xl font-semibold text-gray-300 mb-2  mt-2 tracking-wide">
              Description
            </h3>
            <textarea
              className="h-44 text-sm py-2 px-4 w-full rounded outline-none bg-transparent border-2"
              name=""
              id=""
            ></textarea>
            <button className=" justify-end items-end py-2 px-5 rounded text-sm mt-4 w-full bg-emerald-600 ">
              Create Task
            </button>
          </div>
        </form>
      </div>
  
  );
}

export default CreateTask