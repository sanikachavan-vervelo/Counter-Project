import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {

let [count,setCount] = useState(0)

 const addvalue = () => {
  if (0<=count && count<=107){
  setCount(count+1)
  }
 }


 const removevalue = () => {
  if(108>=count && count>=1){
    setCount(count-1)
  }
 }

 const back = () => {
  setCount(0)
 }
  return (
    <>
     <h1>Counter Project</h1>
     <h3>Counter value {count}</h3>
      <button onClick={addvalue}>Add Value </button>
      <t/>
      <button onClick={removevalue}>Remove Value</button>
      <br />
      <button className='back' onClick={back}></button>
    </>
  )
}

export default App
