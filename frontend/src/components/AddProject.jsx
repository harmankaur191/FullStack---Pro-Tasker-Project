import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import { Link } from "react-router";
import Bluebg from '../assets/bluebg.png'
// Base API URL laoded from Vite environment variables
const API_URL = import.meta.env.VITE_API_URL
export default function AddProject() {

    // access token, user info and logout from AuthContext
    const { token, logout, user } = useContext(AuthContext);
    const navigate = useNavigate();
    //Form field states
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    //request lock and error feedback states
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    // storing userId
    const userId= user?._id;
    async function handleSubmit(e) {
        // prevent default brownser from reload
        e.preventDefault();
        // check if userId or token is not available, set error and redirect to login before making request
        if (!userId ||!token) {
            setError("unauthorized");
            navigate("/login",{replace:true});
            return;
        }
        if (!title) {
            setError("Title is required.");
            return;
        }
        if (!description) {
            setError("Description is required.");
            return;
        }
        setSubmitting(true);
        setError("");
        try{
            // making post request and sending prject payload
            const res = await fetch(`${API_URL}/api/projects`,{
                 method:"POST",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`,
            },
            body: JSON.stringify({
                title:title,
                description:description
            }),
            });
            //safely parse JSON response; fall back to am empty object if non-JSON
            const data = await res.json().catch(()=>({}))
            //clear session state and redirect if token is invalid or expired
            if(res.status === 401){
                logout();
                navigate("/login", {replace:true});
                return;
            }
            
            if(!res.ok){
                throw new Error(data.message || "Failed to add project");
            }
            alert("project added successfully");
            navigate("/dashboard", {replace:true});

        }catch(e){
            setError(e.message || "Failed to add project");

        }finally{
            setSubmitting(false);
        }

    }
    return (<div className="flex min-h-dvh items-center justify-center bg-slate-100 px-4" style={{backgroundImage:`url(${Bluebg})`, backgroundSize:"cover", backgroundPosition:"center", backgroundRepeat:"no-repeat"}} >
        <form className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
            <div className="flex justify-between">
                <h2>
                    Add Project
                    </h2>
                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Back to Dashboard</Link></div>
            <label htmlFor="title"  className="text-sm font-medium text-slate-700">Title</label>
            <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e) => setTitle(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
            <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
            <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
           
            
            {error && <p className="text-red-800">{error}</p>}
            <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Add</button>
        </form>
    </div>)
}