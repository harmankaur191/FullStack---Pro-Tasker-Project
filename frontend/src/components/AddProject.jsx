import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
const API_URL = import.meta.env.VITE_API_URL
export default function AddProject() {

    
    const { token, logout, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const userId= user?._id;
    async function handleSubmit(e) {

        e.preventDefault();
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
            const data = await res.json().catch(()=>({}))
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
    return (<div >
        <form className="w-fit flex flex-col p-5 gap-2" onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e) => setTitle(e.target.value)} />
            <label htmlFor="description">Description</label>
            <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e) => setDescription(e.target.value)} />
            <label htmlFor="task-status">Status</label>
            
            {error && <p>{error}</p>}
            <button type="submit" disabled={submitting} className="py-2 px-3 rounded-sm">Add</button>
        </form>
    </div>)
}