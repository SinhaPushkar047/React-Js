import { useState } from 'react'
import './App.css'

function App() {

  const [counter, setCounter] = useState(12)

  const addVal=function inc(){
    setCounter(counter+1)
  }

  const decVal=function dec(){
    setCounter(counter-1)
  }

  return (
    <>
      <h1 style={{color: "#fff"}}>Counter</h1>
      <h3 style={{color: "#fff"}}>Counter Value</h3>
      <p style={{color: "#fff"}}>{counter}</p>
      <button onClick={addVal}>add value</button>
      <button onClick={decVal}>remove value</button>
    </>
  )
}

export default App
