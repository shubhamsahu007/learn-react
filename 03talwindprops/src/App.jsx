import { useState } from "react";

import "./App.css";
// import Image from "next/image";
import Card from "./components/Card";

function App() {

let myval = {
  username:"Shubham",
  age:23
}

let arr=[1,2,3,4]

  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl mb-4">
        Chai aur Code || Shubham Sahu

      </h1>

      <Card  username="Shubham" btnText="click me to visit" />
      <Card username="Chitra" btnText="visit here"/>

    </>
  );
}

export default App;
