onClick={(e)=>console.log(e)} to find SyntheticBaseEvent 

onClick => react ka event
onclick => Dom ka event

react ne real DOM ke events ko wrap kiya usi ka naam Synthetic events hai.

Real DOM => document.createElement
virtual DOM => React.createElement

to real DOM ke element ko vertual dom mein fetch karne ke liye useRef ka use karte hai

----------------------------------------------------

onChange tab chalega jab change hoga but ref turant chalega.

----------------------------------------------------

let inpRef = useRef();
console.log(inpRef)
O/p => {current:undefined} 

----------------------------------------------------
Note => useRef refrance store karta hai aur ref refrance provide karta hai