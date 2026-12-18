import React from "react";
import About from "./components/About";
import Contect from "./components/Contect";
import Home from "./components/Home";
import { useState } from "react";
import { ContextProvider } from "../src/context/MyContext";
import { useContext } from "react";
import { MyStore } from "./context/MyContext";
import { useEffect } from "react";

const App = () => {
  useEffect(()=>{
    console.log("App rerendeering");
  },[])
  const [count, setCount] = useState(0)
  return (
    <div>
      <h1>Count is - {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      {/* <ContextProvider>
        <Home />
        <About />
      </ContextProvider> */}
      <Contect />
    </div>
  );
};

export default App;
