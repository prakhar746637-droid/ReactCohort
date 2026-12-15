import React, {useState} from 'react'

const Counter = () => {
  let [count, setCount] = useState(0)
  return (
    /* jab same set function ko ek hi function ke andar muliple barr
    call karte hai to setCount ka "batching"(Same set function ko batch kar deta hai)
     ho jata hai that's why No of Rerendering = 1, count bhi 1 se hi badhega
    agar 3 se hi badhana ho to count+1 ki jagah count++ bhi likh sakte ho 

    <div>
     <h1>Count is {count}</h1>
     <button onClick={()=>{
      setCount(count+1)
      setCount(count+1)
      setCount(count+1)
      }}>Increment</button>
      </div>
      -------------------------------------------------------------------
      Set function ke andar previous(matlab current state) hota hai 
      Rerendering = 1 time because batching
      but count 3 se badhega
      */
       <div>
      <h1>Count is {count}</h1>
      <button onClick={()=>{
        setCount((prev)=>prev+1)    // impliset return
        setCount((prev)=>prev+1)      
        setCount((prev)=>prev+1)      
      }}>Increment</button>
    </div>
  )
}

export default Counter
