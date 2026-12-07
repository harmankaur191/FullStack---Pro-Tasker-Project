import { useContext } from "react"
import { AuthContext } from "../context/authContext"
import { useNavigate } from "react-router";

import { useState } from "react";
import { useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL
export default function Dashboard() {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    console.log(user);

    const controller = new AbortController;
useEffect(()=>{
    async function fetchProjects() {
        try {
            const res = await fetch(`${API_URL}/api/projects`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                signal: controller.signal,
            });
            if (res.status === 401) {
                logout();
                navigate("/login", { replace: true });
                return;
            }
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message);
            }
            console.log(data);
            
            setProjects(data.projects);
        } catch (e) {
            if(error.name === "AbortError"){
                setError(error.message || "Failed to load projects");
            }
        }
        finally{
            if(!controller.signal.aborted){
                setLoading(false);
            }
        }

    }
fetchProjects();
return()=>controller.abort();
},[token,logout, navigate]);
if(loading){
    return<p>Loading projects...</p>
}

    return (
        <div>
            <h1>Hi, {user?.username}!</h1>
            {error && <p>{error}</p>}
            <section>
                <h2>Projects</h2>
                <ul>
                    {projects.map(project=>(
                        <li key={project._id}>{project.title}</li>
                    ))}

                </ul>
            </section>
        </div>
    )
}