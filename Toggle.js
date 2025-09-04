import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark] = useState(false);
     
        // if(isDark){
        //     <h2>Dark Theme</h2>
        // }
        // else{
        //     <h2>Light Theme</h2>
        // }
        
  return (
    <div style={{
        backgroundColor: isDark ? '#222' : '#fff',
        color: isDark ? '#fff':'#222',
        height: '100vh',
        textAlign: 'center',
        paddingTop:50
        
    }}>
       <h3>{isDark ? 'Dark Theme': 'Light Theme'}</h3>
      <button onClick={() =>setDark(!isDark)}>Toggle Theme</button>
    </div>
  )
}

export default Toggle
