import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";
import { useState } from "react";

function App() {
  const [amount, setAmount] = useState();
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  // so we want the value of every currency , its in objects form so first we need to hold the keys for that we do

  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };
  
  return (
    <>
      <div
        className="w-full h-screen flex flex-wrap 
          justify-center items-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/4556735/pexels-photo-4556735.jpeg)`,
        }}
      >
        <div className="w-full">
          <div
            className="w-full max-w-md mx-auto 
             border border-gray-100  rounded-lg p-5
             backdrop-blur-sm bg-white/50"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                convert(); // we want the conversion after clicking on submiit btn
              }}
            >
              <div className="w-full mb-1">
                <InputBox
                  label="From"
                  amount={amount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => {
                    setFrom(currency);
                  }}
                  selectCurrency={from}
                  onAmountChange={(amount) => {
                    setAmount(amount);
                  }}
                />
              </div>

              <div className="relative w-full h-0.5">
                <button
                  type="button"
                  className="absolute left-1/2
                -translate-x-1/2
                -translate-y-1/2 border-2
                border-white rounded-md
                bg-orange-500 text-white px-2
                py-0.5"
                  onClick={swap}
                >
                  swap
                </button>
              </div>

              <div className="w-full mt-1 mb-4">
                <InputBox
                  label="To"
                  amount={convertAmount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => {
                    setTo(currency);
                  }}
                  selectCurrency={to}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 
                text-white px-4 py-3 rounded-lg"
              >
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
