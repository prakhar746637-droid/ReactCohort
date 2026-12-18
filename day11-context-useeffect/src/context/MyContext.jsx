import { useState } from "react";
import { createContext } from "react";

//consumer
export const MyStore = createContext();

//Provider
export const ContextProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  return (
    // value mein duble object issliye lagaye kyoki value sirf ek chez bhej pati hai
    <MyStore.Provider value={{ count, setCount }}>{children}</MyStore.Provider>
  );
};
