import React from "react";

const Login = ({ setToggle }) => {
  return (
    <div className="bg-gray-300 p-6 w-100 rounded-xl flex flex-col gap-4">
      <h1>Login</h1>
      <form className="flex flex-col gap-4" action="">
        <input
          className="p-2 border border-gray-600 rounded-2xl"
          type="text"
          placeholder="Email"
        />
        <input
          className="p-2 border border-gray-600 rounded-2xl"
          type="password"
          placeholder="Password"
        />
        <button className="bg-blue-600 border border-blue-800 cursor-pointer p-2 rounded-2xl">
          Login
        </button>
      </form>
      <p>
        Did't have an Account?{" "}
        <span
          onClick={() => setToggle((prev) =>! prev)}
          className="text-blue-600 cursor-pointer"
        >
          Register hear
        </span>
      </p>
    </div>
  );
};

export default Login;
