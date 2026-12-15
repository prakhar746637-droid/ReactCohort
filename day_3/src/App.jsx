import React, { useState } from "react";
import Contect from "./Contact";

// NOTE : useState kevel parent function ko hi rerender karta hai ex : yaha App function ko

const App = () => {
  let [count, setCount] = useState(0);
  console.log(count);

  return (
    <div>

      {Contect()} // Contect.jsx mein kuch bhi change karne per yaha change nahi
      hoga because ise javascript ki tarah se call kiya gaya hai
      <Contect /> // live changes honge because jsx jaisa call kiya hai //
      onClick inline events hai


      <h1>Count is - {count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default App;
