npm run dev karne ke baad file triger hoti hai respectively :->
 1. pakege.json
 2. index.html
 3. src/main.jsx
 4. create vertual DOM
 5. Recounsilation via HMR(Hot Module Replasement)
---------------------------------------------------------------------------------------------------------------------------
function greet(name) {
  console.log(name);
}

greet("Prakhar");
 1. Parameter : here 'name' is a "Parameter"

 2. Argument : greet("Prakhar");

 3. Props (Properties) :
   function App() {
  return <User name="Prakhar" />;
}
  hear => name="Prakhar" → Prop
 -----------------------------------------------------------------------------------------------------------------------------------