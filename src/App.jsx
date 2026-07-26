import { useState, useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")


  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)

    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  return (
    <div className='flex items-center justify-center h-screen'>
      <div className="w-full max-w-2xl m-auto shadow-md rounded-lg px-4 py-3 my-8 secondary-bg primary-text border-2 border-gray-500/50">
        <h1 className='text-center my-3 primary-text font-bold mb-8 text-2xl md:text-3xl'>PASSWORD GENERATOR</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-[#1c1d1c]">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className='outline-none primary-text primary-bg-color px-3 py-0.5 shrink-0'
          >COPY
          </button>

        </div>
        <div className='flex flex-col gap-1'>
          <div className='flex items-center justify-between'>
            <span className='text-gray-200/60'>Length</span>
            <span>{length}</span>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer w-full accent-[#00e87a]'
              onChange={(e) => { setLength(e.target.value) }}
            />
          </div>
        </div>


        <div className="flex items-center gap-x-3 mt-3">
          <label htmlFor="numberInput" className="flex items-center justify-between w-full gap-x-2 cursor-pointer select-none">
            <span className=" text-gray-200">Numbers</span>
            <div className='flex items-center justify-between'>
              <input
                type="checkbox"
                id="numberInput"
                className="sr-only peer"
                defaultChecked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />

              {/* Toggle Switch Body */}
              <div className="w-7 h-4 bg-[#1c1d1c] rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-0.5 after:inset-s-0.5 after:bg-black after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#00e87a] relative"></div>
            </div>
          </label>
        </div>

        <div className="flex items-center gap-x-3 mt-2">
          <label htmlFor="characterInput" className="flex items-center justify-between w-full gap-x-2 cursor-pointer select-none">
            <span className="text-gray-200">Characters</span>
            <div className='flex items-center justify-between'>
              <input
                type="checkbox"
                id="characterInput"
                className="sr-only peer"
                defaultChecked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
              />

              {/* Toggle Switch Body */}
              <div className="w-7 h-4 bg-[#1c1d1c] rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-0.5 after:inset-s-0.5 after:bg-black after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#00e87a] relative"></div>
            </div>
          </label>
        </div>

        <button
          className='w-full  rounded-lg py-1 mt-3 bg-[#00e87a] text-black font-medium'
          onClick={passwordGenerator}
        >
          Generate New Password
        </button>

      </div>
    </div>
  )
}

export default App