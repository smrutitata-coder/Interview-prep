const { useState } = React;

export default function App() {
  const [formData, setFormData] = useState({name:'', email:'', address: '', city: ''})
  const [step, setStep] = useState(1)
  const formHandler = (event)=>{
    event.preventDefault()
    const {name, value} = event.target

    setFormData(prev=> ({...prev, [name]: value}))
  }

  const submitHandler = (event)=>{
 event.preventDefault()
  }

  return(
<>
  <p>Step {step} of 3</p>
    <form onSubmit={submitHandler}>
    {step === 1 && (
      <>
      <label>Name: <input type="text" name="name" value={formData.name} onChange={(e)=> formHandler(e)} /></label>
      <label>Email: <input type="text" name="email" value={formData.email} onChange={(e)=> formHandler(e)} /></label>
      </>
    )}

     {step === 2 && (
      <>
     <label>Address: <input type="text" name="address" value={formData.address} onChange={(e)=> formHandler(e)} /></label>
      <label>City: <input type="text" name="city" value={formData.city} onChange={(e)=> formHandler(e)} /></label>
      </>
    )}
    {step === 3 && (
      <>
      <p>Summary</p>
       <p>Name: {formData.name}</p>
        <p>Email: {formData.email}</p>
         <p>address: {formData.address}</p>
          <p>City: {formData.city}</p>
      
      </>
    )}
    <button type="button"  disabled={step===3} onClick={()=> setStep(prev=>prev+1)}>Next</button>
     <button type="button" disabled={step===1} onClick={()=> setStep(prev=>prev-1)}>Back</button>
    </form>
    
    </>
  )
}