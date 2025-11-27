
import useLocalStorage from "./useLocalStorage";
export default function Reset(){
    const {email,setEmail}=useLocalStorage();
   
    
    return(
        <>
        <h3>Reset Password</h3>
        <input 
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>{
            setEmail(e.target.value)
        }}
        />
        <br/>
        
        <button>Submit</button>
        <br/>

        </>
    )
}