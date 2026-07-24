import ToggleButton from "./Togglebutton"
import { use, useState } from "react"



function App() {

  const [InputValue, setInputValue] = useState("");
  const [RangeValue, setRangeValue] = useState(0);
  const [GeneratedPass, setGeneratedPass] = useState("");

  const passString = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


  const PassGenerator = (e) => {
    const newValue = e.target.value;
    setRangeValue(newValue);
   
    let pass = "";

    for (let i = 0; i < RangeValue; i++) {
      const index = Math.floor(Math.random() * passString.length);
      pass += passString.charAt(index);
    }

    setGeneratedPass(pass);
    console.log(GeneratedPass);
    // console.log(InputValue);
  }


  return (
    <div className="flex flex-col gap-2 items-center justify-center h-screen">

      <h1>PASSWORD GENERATOR</h1>
      {/* Generated Password */}
      <div className="border border-black rounded-2xl w-250 p-3">
        <div>
          <input
            type="text"
            value={InputValue}
            placeholder="No Character Sets Selected"
            className="w-50 outline-none"
            readOnly
          />
        </div>
        {/* Password Difficulty */}
        <div>
          <div className="flex items-center justify-between">
            <span>STRENGTH</span>
            <span>Strong</span>
          </div>
          <div className="w-ful p-1 bg-black h-1">
          </div>
          <div>
            <span></span>
          </div>
        </div>
        {/* password range */}
        <div>
          <div className="flex items-center justify-between">
            <span>Length</span>
            <span>{RangeValue}</span>
          </div>
          <div>
            <input
              type="range"
              className="w-full"
              min={4}
              max={24}
              value={RangeValue}
              onChange={PassGenerator}
            />
          </div>
          <div className="flex items-center justify-between">
            <span>4</span>
            <span>24</span>
          </div>
        </div>
        <hr />
        {/* Conditions button */}
        <div className="flex items-center justify-between">
          <span>Uppercase A-Z</span>
          <div>
            <input type="checkbox" className="" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span>Lowercase a-z </span>
          <div>
            <input type="checkbox" className="" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span>Numbers 0-9</span>
          <div>
            <input type="checkbox" className="" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span>Symbols !@#$</span>
          <div>
            <input type="checkbox" className="" />
          </div>
        </div>
        <button className="w-full p-2 rounded-2xl bg-green-500 text-white">
          Generate New Password
        </button>
      </div>

    </div>
  )
}

export default App
