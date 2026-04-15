import { useEffect } from 'react';
import { useRef } from 'react';
import { useState } from 'react'
import { useCallback } from 'react';

function App() {
  const [length, setLenght] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // useRef() hook
  const passwordRef = useRef(null);



  // useCallback() hook
  // --- used for memoization(saving data in cache which can be used for next rendering)
  //     basically it is used for optimization   
  const passwordGenrerator = useCallback(() => {       // iska cache concept pdo
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+={}[]`~"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]) // isme set password bss optimization 
                                                        // k liye daala hai
                          // --yaha hamne useCallback ki saari dependencies me number diye hai
                          //   but setPassword function hai.. password kyu nhi diya because password 
                          //   baar baar change hoga aur ye infinite loop me chala jaayega 


  const copyPasswordToClipboard = useCallback(()=>{
      passwordRef.current?.select();   // iss line k bina bhi copy ho rha tha but this is for 
                                       // better user experience .. iske alawa aur bhi user 
                                       // expirience bdane wali cheezein krr skte ho isse
      
      //passwordRef.current?.setSelectionRange(0,3);       this is also an exaple of ref
                                                       //  isse ek range me copy krr skte hai
      
      
      window.navigator.clipboard.writeText(password);   // abhi ham core react me kaam krr rhe 
  },[password])                                         // hai isliye window object ko directly 
                                                        // access krr skte hai kyuki react finally
                                                        // js me hi convert hogi 
                                                        // but we cannot access directly window object
                                                        // in nextjs 
                                                        // nextjs me aisa nhi krr skte 


  // useEffect() hook 
  // ye use hota hai ki kab function re-render krna hai
  // ye function as a input leta hai aur dependencies leta hai jinke change hone prr 
  // function ko re-run krna hai                                               
  useEffect(()=>{
      passwordGenrerator()
  },[length,numberAllowed,charAllowed,passwordGenrerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg p-4 my-8 text-orange-500 bg-gray-800' >
        <h1 className='text-center text-white mb-3' >Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white' >
          <input
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='password'
            readOnly
            ref={passwordRef}
          />
          <button 
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0' 
          onClick={copyPasswordToClipboard}
          >
          Copy
          </button>
        </div>

        <div className='flex text-sm gap-x-2' >
          <div className='flex items-center gap-x-1' >
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLenght(e.target.value) }}
            />
            <label>Length : {length} </label>
          </div>
          <div>
            <input 
            type="checkbox" 
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={()=>{
              setNumberAllowed((prev)=>!prev)
            }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div>
            <input 
            type="checkbox" 
            defaultChecked={charAllowed}
            id="charInput"
            onChange={()=>{
              setCharAllowed((prev)=>!prev)
            }}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>

      </div>

    </>
  )
}

export default App
