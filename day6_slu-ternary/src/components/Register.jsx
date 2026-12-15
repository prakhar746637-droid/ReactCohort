import React from "react";
import { useState } from "react";

const Register = ({ setToggle, setUsers }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault(); //form ko  reload hone se rokne ke liye
    // users.push(formData) ye formData ko usersmein push to kar dega but rerender nahi karega
    setUsers((prev) => [...prev, formData]);
    setFormData({
      // submit karne ke baad input khali kar do
      name: "",
      email: "",
      password: "",
    });
  };
  return (
    <div className="bg-gray-300 p-6 w-100 rounded-xl flex flex-col gap-4">
      <h1>Register</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" action="">
        <input
          required
          value={formData.image} // for 2 way binding jisse input react ke control mein rahta hai(yaani formData mein default mein kuch store hai ya nahi)
          name="image"
          onChange={handleChange}
          className="p-2 border border-gray-600 rounded-2xl"
          type="url"
          placeholder="image"
        />
        <input
          required
          value={formData.name} // for 2 way binding jisse input react ke control mein rahta hai(yaani formData mein default mein kuch store hai ya nahi)
          name="name"
          onChange={handleChange}
          className="p-2 border border-gray-600 rounded-2xl"
          type="text"
          placeholder="Name"
        />
        <input
          required
          value={formData.email} // for 2 way binding jisse input react ke control mein rahta hai(yaani formData mein default mein kuch store hai ya nahi)
          name="email"
          onChange={handleChange}
          className="p-2 border border-gray-600 rounded-2xl"
          type="text"
          placeholder="Email"
        />
        <input
          required
          value={formData.password} // for 2 way binding jisse input react ke control mein rahta hai
          name="password"
          onChange={handleChange}
          className="p-2 border border-gray-600 rounded-2xl"
          type="password"
          placeholder="Password"
        />
        <button className="bg-blue-600 border border-blue-800 cursor-pointer p-2 rounded-2xl">
          Register
        </button>
      </form>
      <p>
        Already have an Account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-600 cursor-pointer"
        >
          Login hear
        </span>
      </p>
    </div>
  );
};

export default Register;
