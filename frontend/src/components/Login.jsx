import { useContext } from "react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import loginBg from '../assets/loginbg.jpeg';

import { AuthContext } from "../context/authContext";
// Base API URL laoded from Vite environment variables
const API_URL = import.meta.env.VITE_API_URL
export default function Login() {
    //access authentication state and login updates from AuthContext
    const { login, user } = useContext(AuthContext);
    const navigate = useNavigate();

    //Form input values and UI feedback states
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

    //redirect immediately if the user is already authenticated
    if(user){
        return <Navigate to="/dashboard" replace />
    }

    async function handleSubmit(e) {
        //Prevent full page reload on form submission
        e.preventDefault();

        if(!email){
            setError("Email address is required");
            return;
        }
         if(!password){
            setError("password is required");
            return;
        }
        //clear any error and disable the submit button while the request runs
        setError("");
        setSubmitting(true);

        try {
            //make POST request and send login credentials as JSON to the backend authentication endpoint
            const res = await fetch(`${API_URL}/api/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();
            // throw an error for non HTTP responses
            if (!res.ok) {
                throw new Error(data.message || 'Login Failed')
            }
            // require a token before saving auth state and navigating
            if (data.token) {
                login(data.token, data.user);

            } else {
                throw new Error("No token returned by server");
            }
            navigate("/dashboard", {replace: true});
        } catch (e) {

            // display errors to the user
            setError(e.message || 'Login Failed');
        } finally {
            //re-enable the form once the request fnishes
            setSubmitting(false);
        }

    }


    return (
        <div className="flex min-h-dvh items-center justify-center bg-slate-100 px-4 b" style={{backgroundImage:`url(${registerBg})`, backgroundSize:"cover", backgroundPosition:"center", backgroundRepeat:"no-repeat"}}>
            {/* login card container */}
            <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="space-y-1">
                    <h1>Pro-Tasker</h1>
                    <h2 className="text-2xl font-semibold tracking-tight">Log In</h2>

                    <p className="text-sm text-slate-500">Sign In to acces your projects and tasks.</p>
                </div>
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address:</label>
                <input type="email" id="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
                
                <label htmlFor="password" className="text-sm font-medium text-slate-700">Password:</label>
                <input type="password" id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
                
                <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2  font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Log In</button>
               {/* alert for validation or login errors */}
                {error && <p role="alert" className="text-red-800">{error}</p>}
                {/* link to RegisteratioForm */}
                <p className="text-sm text-slate-500">Don't have an account! <span className="text-black"><Link to="/register ">Register Now!</Link></span></p>
            </form>
        </div>
    )
}