import React, { useState } from 'react'

export const Input = () => {
    const [data,setData] = useState("")
    const handleInput = (event : React.ChangeEvent<HTMLInputElement>)=>{
        setData(event.target.value)
    }
  return (
    <div  style={{display:"flex", flexDirection:"column", width:"10%"}}>    
        <span >Du lieu: {data}</span>
        <input type="text" onChange={handleInput}/>
    </div>
  )
}