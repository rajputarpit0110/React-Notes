import { useState } from 'react'
import InputBox from './components/InputBox'


function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
    style={{
            backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
        }}
    >
      <InputBox label="from" inputAllowed={true}/>
    </div>
  )
}

export default App
