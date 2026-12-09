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
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px4">
            <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
               <div className="space-y-1">
                <h2 className="text-2xl font-semibold tracking-tight">Register Here!</h2>
                </div> 
                <label htmlFor="username" className="text-sm font-medium text-slate-700">Username:</label>
                <input type="text" id="username" value={username} placeholder="Enter your Username" onChange={(e)=>setUsername(e.target.value)} required className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email:</label>
                <input type="email" id="email" value={email} placeholder="Enter your email address" onChange={(e)=>setEmail(e.target.value)} required className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                <label htmlFor="password" className="text-sm font-medium text-slate-700">Password:</label>
                <input type="password" id="password" value = {password} placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)} required className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                <label htmlFor="confirmpassword" className="text-sm font-medium text-slate-700">Confirm Password:</label>
                <input type="password" id="confPassword" value={confPassword} placeholder="Confirm password" onChange={(e)=>setConfPassword(e.target.value)} required className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                
                <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Register</button>
                {error && <p role ="alert" className="text-red-800">{error}</p>}
            </form>
        </div>
    )
}