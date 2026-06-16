import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);

  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*-_+=[]{}~`";
    }

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  // the below function i.e. copyPasswordToClipboard  is used to copy the password to clipboard
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <div
        className="w-full max-w-lg
    bg-gray-500 rounded-lg 
    mx-auto shadow-lg 
    px-4  py-3 my-8   text-xl border-2 border-red-600"
      >
        <h1 className="text-white text-center my-4 ">Password Generator</h1>

        <div className="flex shadow overflow-hidden mb-4 border-2  border-red-600">
          <input
            type="text"
            value={password}
            placeholder="Password"
            className="outline-none w-full py-1 px-3 rounded "
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="outline-none px-3 py-0.5 shrink-0  bg-blue-700 rounded"
          >
            copy
          </button>
        </div>

        {/* --------------------------------------------> next div<--------------------------------------------------------- */}
        <div className="flex text-sm border-2 border-red-600 gap-x-2">
          <div className="flex items-center gap-x-2">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="text-orange-400">Length :{length}</label>
          </div>

          {/* ---------------------------------------> div of number & special character checkbox<----------------------------- */}
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />

            <label htmlFor="numberInput " className="text-orange-400">
              Numbers
            </label>

            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="checkInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />

            <label htmlFor="checkInput" className="text-orange-400">
              Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
