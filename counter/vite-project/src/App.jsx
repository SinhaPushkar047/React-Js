import { useState } from 'react'
import './App.css'

function App() {

  const [counter, setCounter] = useState(12)
  const [message,setMessage]= useState("")

  const addVal=function inc(){
    if(counter+1<=20){
      setCounter(counter+1)
      setMessage("")
    }
    else setMessage("You can only increase it till 20")
  }

  const decVal=function dec(){
    if(counter-1>=0){
      setCounter(counter-1)
      setMessage("")
    }
    else setMessage("You can't make counter negative")
  }

  return (
    <>
      <h1 style={{color: "#fff"}}>Counter</h1>
      <h3 style={{color: "#fff"}}>Counter Value</h3>
      <p style={{color: "#fff"}}>{counter}</p>
      <button onClick={addVal}>add value</button>
      <button onClick={decVal}>remove value</button>
      {message && <h3 style={{color: "red"}}>{message}</h3>}
    </>
  )
}

export default App
