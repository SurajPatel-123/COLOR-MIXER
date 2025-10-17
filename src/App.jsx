import { useState } from "react"

export default function App(){
  const colors=JSON.parse(localStorage.getItem("color"))
  const [r,setR]=useState(colors && colors.r?colors.r:0);
   const [g,setG]=useState(colors && colors.r?colors.g:0);
    const [b,setB]=useState(colors && colors.r?colors.b:0);
    const save=()=>{
      localStorage.setItem("color",JSON.stringify({r,g,b}))
    }
  return(
 <div>
  <h1 style={{display:"flex", alignItems:"center", justifyItems:"center", justifyContent:"center", marginLeft:"30rem",height:100, width:200}}>Color Picker</h1>
  <div style={{backgroundColor: 'rgb('+r+','+g+','+b+')', height:100, width:100}}></div>
  <label htmlFor="red"></label>
  <input type="range" value={r} onChange={(event)=>setR(event.target.value)} min={0} max={255} />
  <br />
  <br />
    <label htmlFor="green"></label>
  <input type="range" value={g} onChange={(event)=>setG(event.target.value)} min={0} max={255} />
  <br />
  <br />
    <label htmlFor="blue"></label>
  <input type="range" value={b} onChange={(event)=>setB(event.target.value)} min={0} max={255} />
  <br />
  <br />
  <button onClick={save}>Save</button>
 </div>   
  )
}