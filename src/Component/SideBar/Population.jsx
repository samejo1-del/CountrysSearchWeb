import { useState } from "react";


const Population=({setpopulation})=>{
    const[minimium,setminimium]=useState("");
    return(
        <>
        <h1 className="text-2xl font-bold font-mono ml-3">Population</h1>
        <div className="flex items-center gap-1 ml-4">
<input type="text" id="minnum" placeholder="min" className="w-20 border-1"
onChange={(e)=>setminimium(e.target.value)}
/>
<div className="w-6 h-0 border-2">
</div>
<input type="text" id="maxnum" placeholder="max" className="w-20 border-1"
onChange={(e)=>{
    setpopulation({
        min:minimium,
        max:e.target.value
    })
}}/>
        </div>
        </>
    )
}
export default Population;