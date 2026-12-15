import React from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import { useState } from "react";
import Usercard from "./components/Usercard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  return (
    <div className="bg-gray-400 h-screen flex justify-center items-center">
      {toggle ? (
        users.map((elem) => <Usercard user={elem} />)
      ) : (
        <Register setToggle={setToggle} setUsers={setUsers} />
      )}
    </div>
  );
};

export default App;
