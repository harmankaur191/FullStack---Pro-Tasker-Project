import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import { createTask } from "../utils/fetchTasks";
import { Link } from "react-router";

export default function AddTaskPage(){
    const {projectId} = useParams();
    const {token, logout} = useContext(AuthContext);
    const navigate =useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("To-Do");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    async function handleSubmit(e){

        e.preventDefault();
        if(!projectId){
            setError("Project Id not found");
            return;
        }
        if(!title){
            setError("Title is required.");
            return;
        }
        if(!description){
            setError("Description is required.");
            return;
        }
        setSubmitting(true);
        setError("");
        try{
            await createTask(projectId, {
                title:title,
                description:description,
                status,
            }, token);
            navigate("/dashboard",{replace:true});
        }catch(e){
            if(e.status === 401){
                logout();
                navigate('/login', {replace:true});
                return;
            }
            setError(e.message || "Failed to add task");
        }finally{
            setSubmitting(false);

        }

    }

    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px4">
            <form className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
                <div className="flex justify-between">
                    <h2 className="text-2xl font-semibold tracking-tight">Add Task</h2>
                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Back to Dashboard
                        </Link>
                </div>
                <label htmlFor="task-title" className="text-sm font-medium text-slate-700">Title</label>
                <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e)=>setTitle(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                <label htmlFor="task-description" className="text-sm font-medium text-slate-700">Description</label>
                <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e)=>setDescription(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"/>
                <label htmlFor="task-status" className="text-sm font-medium text-slate-700">Status</label>
                <select id="task-status" value={status} onChange={(e)=> setStatus(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" >
                    <option value="To-Do">To-Do</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Done">Done</option>
                </select>
                {error && <p>{error}</p>}
                <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Add</button>
            </form>
        </div>
    )
}