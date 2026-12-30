import React from 'react'
const { useState, useRef } = React;

export default function App() {
  const [otp, setOtp] = useState(["", "", "", ""]);

  const inputRefs = useRef([]);

  const handleChange = (e, index)=>{
    const val = e.target.value
    if(!/^\d?$/.test(val)) return
    setOtp(prev => prev.map((d,i) => (i === index ? val : d)))

    if(val !== "" && index <otp.length -1){
        inputRefs.current[index+1].focus()
    }
  }

    const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };


  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>OTP Input</h2>
      <div style={{ display: "flex", gap: "12px", justifyContent: 'center' }}>
       {otp.map((digit, index)=> (
        <input 
        key={index} 
        type="text" 
        value={digit} 
        maxLength={1} 
        ref={(el)=>(inputRefs.current[index] = el)}
        onChange={(e)=>{handleChange(e,index)}} 
        onKeyDown={(e) => handleKeyDown(index, e)}
        style={{ display: "flex", gap: "12px", width: '30px', height: '30px' }} />
       ))}
       
      </div>
      <p style={{ marginTop: "16px" }}>OTP: {otp.join("")}</p>
    </div>
  );
}