import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [counter,setCouter]=useState(10);

  function add(){
    if(counter<20)setCouter(counter+1);
  }
  function sub(){
    if(counter>0)setCouter(counter-1);
  }
  
    return(
      <>
          <h2>Count = {counter} </h2>
          <br />
          <button onClick={add}>Increase</button>
          <br />
          <button onClick={sub}>Decrease</button>
      </>
    )
}

export default App
