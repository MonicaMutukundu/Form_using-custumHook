
import Login from "./login"

import Reset from "./reset"
import { useState } from "react"

function App() {
  const [form,setform]=useState("login");
  

  return (
    <>
    <h1>Welcome</h1>
    {form==="login" ? <Login/> :<Reset/>}
    <button onClick={()=>{
      setform(form==="login" ? "reset" :"login")
    }}>{form==="login" ? "Forgot Password":"Back to Login"}</button>
      
    </>
  )
}

export default App
