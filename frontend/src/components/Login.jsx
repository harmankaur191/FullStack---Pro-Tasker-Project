import { useContext } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { AuthContext } from "../context/authContext";

const API_URL = import.meta.env.VITE_API_URL
export default function Login(){
    const {login, user} = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e){
        e.preventDefault();
       setError("");
       setSubmitting(true);

        try{
            const res = await fetch(`${API_URL}/api/users/login`,{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email, password})
            });

            const data = await res.json();
            if(!res.ok){
                throw new Error(data.message || 'Login Failed')
            }
            if(data.token){
                login(data.token, data.user);
                
            }else{
                throw new Error("No token returned by server");
            }
            navigate("/dashboard")
        }catch(e){
            setError(e.message || 'Login Failed');
        }finally{
            setSubmitting(false);
        }

    }


    return(
        
        <form onSubmit={handleSubmit} className="flex flex-col border-1 border-solid w-fit p-5 justify-self-center h-fit self-center">
            <h2>
                Log In
            </h2>
            <label>Email Address:</label>
            <input type="email" id="email" placeholder="Enter your email address" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <label>Password:</label>
            <input type="password" id="password" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type="submit" disabled={submitting} className="border-solid border-1">Log In</button>
            {error && <p role="alert">{error}</p>}
        </form>
    )
}