import './App.css'

function App() {

  const changeColor=(color)=>{
    return document.body.style.backgroundColor=color
  }

  return (
    <>
    <button style={{backgroundColor:"red",color:"white"}} onClick={()=>changeColor('red')}>Red</button>
    <button style={{backgroundColor:"green",color:'white'}} onClick={()=>changeColor('green')}>Green</button>
    <button style={{backgroundColor:"blue",color:'white'}} onClick={()=>changeColor('blue')}>Blue</button>
    <button style={{backgroundColor:"olive",color:'white'}} onClick={()=>changeColor('olive')}>Olive</button>
    <button style={{backgroundColor:"gray",color:'white'}} onClick={()=>changeColor('gray')}>Gray</button>
    <button style={{backgroundColor:"yellow",color:'black'}} onClick={()=>changeColor('yellow')}>Yellow</button>
    <button style={{backgroundColor:"pink",color:'black'}} onClick={()=>changeColor('pink')}>Pink</button>
    <button style={{backgroundColor:"purple",color:'white'}} onClick={()=>changeColor('purple')}>Purple</button>
    <button style={{backgroundColor:"lavender",color:'black'}} onClick={()=>changeColor('lavender')}>Lavender</button>
    <button style={{backgroundColor:"white",color:'black'}} onClick={()=>changeColor('white')}>White</button>
    <button style={{backgroundColor:"black",color:'white'}} onClick={()=>changeColor('black')}>Black</button>
    </>
  )
}

export default App
