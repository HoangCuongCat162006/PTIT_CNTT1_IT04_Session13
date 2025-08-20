import React, { useState } from 'react'

export const LanguageAndMode = () => {
    const [options, setOptions] = useState({
        theme: "Sáng",
        language: "Tiếng Việt"
    })
    const toggleTheme = ()=>{
        setOptions((prev)=>({
            ...prev,
            theme : options.theme === "Sáng"? "Tối": "Sáng"
        }))
    }

    const toggleLanguage = ()=>{
        setOptions((prev)=>({
            ...prev,
            language: options.language === "Tiếng Việt"? "Tiếng Anh":"Tiếng Việt"
        }))
    }
  return (
    <div>
     <div style={{display:"flex", flexDirection:"column", marginBottom:"20px",
     color: options.language === "Tiếng Việt" && options.theme === "Tối"? "white":"black",
     backgroundColor: options.language === "Tiếng Việt" && options.theme === "Tối"? "black":"white",
     }}>
        <span>Nền: {options.theme}</span>
        <span>Ngôn ngữ: {options.language}</span>
    </div> 
    <button onClick={toggleTheme} style={{marginRight:"20px"}}>toggle theme</button>
    <button onClick={toggleLanguage}>toggle language</button>  
    </div>
    
  )
}