import { useState } from "react"
import { useNavigate } from "react-router";

const API_URL = import.meta.env.VITE_API_URL

export default function RegistrationForm(){
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confPassword, setConfPassword] = useState('');
    const[error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
   
async function  handleSubmit(e){
        e.preventDefault();
        setError('');
        if(password !== confPassword){
            setError("Password do not match");
            return;
        }
        setSubmitting(true);
    
    try{
        const res = await fetch(`${API_URL}/api/users/register`,{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({username, email, password})
        });

        const data = await res.json();
        if(!res.ok){
            throw new Error(data.message || 'Registration failed');
        }
        navigate("/login");
        
    }catch(e){
        setError(e.message);
    }finally{
        setSubmitting(false);
    }}
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Register Here!</h1>
                <label>Username:</label>
                <input type="text" id="username" value={username} placeholder="Enter your Username" onChange={(e)=>setUsername(e.target.value)} required/>
                <label>Email:</label>
                <input type="email" id="email" value={email} placeholder="Enter your email address" onChange={(e)=>setEmail(e.target.value)} required/>
                <label>Password:</label>
                <input type="password" id="password" value = {password} placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)} required/>
                <label>Confirm Password:</label>
                <input type="password" id="confPassword" value={confPassword} placeholder="Confirm password" onChange={(e)=>setConfPassword(e.target.value)} required/>
                <button type="submit" disabled={submitting}>Register</button>
                {error && <p role ="alert">{error}</p>}
            </form>
        </div>
    )
}