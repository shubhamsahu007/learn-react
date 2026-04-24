import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
// import './App.css'

function App() {
  // let counter = 5;

  let [counter, setCounter] = useState(5);
  let [showwarning,setShowwarning]= useState(false);

  const addvalue = () => {
    console.log("clicked : " + counter);
    counter = counter + 1;
    setCounter(counter);

  };

  const removevalue = () => {
    if (counter >0) {
        setCounter(counter - 1);
        setShowwarning(false);

    }
    else{
     setShowwarning(true)
    }
  
  };

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter value :{counter} </h2>

      <button onClick={addvalue}>Add value :{counter}</button>
      <br />
      <button onClick={removevalue}>remove value:{counter}</button>

    
      {showwarning  && (<p style={{ color: "red" }}>Counter is cannot be less than 0</p>)}
    </>
  );
}


export default App;
