import React, { useState } from "react";

const Login = () => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("email is", Email);
    console.log("password is", Password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center ">
      <div className="border-2 border-emerald-500 p-20 rounded-xl">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={Email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="text-black border-2 border-emerald-500 rounded-full py-4 px-3 text-xl outline-none bg-transparent placeholder:text-gray-400 "
            type="Email"
            placeholder="Enter Your Name"
          />
          <input
            value={Password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            className="text-black border-2 border-emerald-500 rounded-full py-4 px-3 text-xl outline-none bg-transparent placeholder:text-gray-400 mt-4"
            type="Password"
            placeholder="Enter Password"
          />
          <button className="text-white  bg-emerald-600 rounded-full py-4 px-3 text-xl outline-none placeholder:text-white mt-4">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
