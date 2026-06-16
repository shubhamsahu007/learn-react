import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div className="w-full h-screen transition duration-200" 
    style={{ backgroundColor:color }}>
      

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center bg-white gap-3 shadow-lg  px-3 py-2 rounded-3xl ">


          <button
            onClick={() => setColor("red")}  // why we have written like this  onClick={() => setColor("red")} because
            // onClick method expects that we are passing the function but if we write only like this onClick={ setColor("red")}
            // this is the reference only . while using this we cannnot pass the parameter  so for passing the parameter we write like 
            // this onClick={() => setColor("red")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "red" }}>
            Red
          </button>

           <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "green" }}>
            Green
          </button>

           <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "blue" }}>
            blue
          </button>

          <button
            onClick={() => setColor("olive")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "olive" }}>
            olive
          </button>

          <button
            onClick={() => setColor("Gray")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "Gray" }}>
            Gray
          </button>

          <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 text-black rounded-full shadow-lg"
            style={{ backgroundColor: "yellow" }}>
            yellow
          </button>

          <button
            onClick={() => setColor("pink")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "pink" }}>
            pink
          </button>

          <button
            onClick={() => setColor("purple")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "purple" }}>
            purple
          </button>

          <button
            onClick={() => setColor("lavender")}
            className="outline-none px-4 py-1 text-black rounded-full shadow-lg"
            style={{ backgroundColor: "lavender" }}>
            lavender
          </button>

          <button
            onClick={() => setColor("white")}
            className="outline-none px-4 py-1 text-black rounded-full shadow-lg"
            style={{ backgroundColor: "white" }}>
            white
          </button>

          <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 text-white rounded-full shadow-lg"
            style={{ backgroundColor: "black" }}>
            black
          </button>



        </div>

      </div>
    </div>
  );
}

export default App;
