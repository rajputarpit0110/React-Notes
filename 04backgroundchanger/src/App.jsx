import { useState } from 'react'

import './App.css'

function App() {
  const[color,setColor]=useState('black')
  
  return (
    <>
      <div className='h-screen w-screen overflow-hidden' style={{backgroundColor:color}}>
        <div className='flex p-1 bg-blue-800 rounded-3xl w-auto justify-center align-middle bottom-4 m-3'>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'red'}} onClick={()=>setColor('red')}>Red</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'green'}} onClick={()=>setColor('green')}>Green</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'blue'}} onClick={()=>setColor('blue')}>Blue</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'olive'}} onClick={()=>setColor('red')}>Olive</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'gray'}} onClick={()=>setColor('gray')}>Gray</button>
            <button className='p-0 rounded-b-full m-1 text-black' style={{backgroundColor:'yellow'}} onClick={()=>setColor('yellow')}>Yellow</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'pink'}} onClick={()=>setColor('pink')}>Pink</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'purple'}} onClick={()=>setColor('purple')}>Purple</button>
            <button className='p-0 rounded-b-full m-1 text-black' style={{backgroundColor:'lavender'}} onClick={()=>setColor('lavender')}>Lavender</button>
            <button className='p-0 rounded-b-full m-1 text-black' style={{backgroundColor:'white'}} onClick={()=>setColor('white')}>White</button>
            <button className='p-0 rounded-b-full m-1' style={{backgroundColor:'black'}} onClick={()=>setColor('black')}>Black</button>
        </div>
      </div>
    </>
  )
}

export default App
