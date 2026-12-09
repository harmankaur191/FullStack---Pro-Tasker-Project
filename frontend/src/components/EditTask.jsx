const API_URL = import.meta.env.VITE_API_URL
import { useContext, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import Bluebg from '../assets/bluebg.png'
export default function EditTask() {

    const { taskId } = useParams();
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const task = location.state?.task;
    const projectId = location.state?.projectId;
    const targetId = task?._id || taskId;
    const [title, setTitle] = useState(task?.title || "");
    const [description, setDescription] = useState(task?.description || "");
    const [status, setStatus] = useState(task?.status || "To-Do");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");



    async function handleSubmit(e){
        e.preventDefault();
        if (!token) {
            logout();
            navigate("/login", { replace: true });
            return;
        }
        if (!title) {
            setError("Title is required");
            return;
        }
        if (!description) {
            setError("Description is required.");
            return;
        }
        setSubmitting(true);
        setError("");
        try {
            const res = await fetch(`${API_URL}/api/tasks/${targetId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: title,
                    description: description,
                    status,
                }),
            });
            const data = await res.json().catch(() => ({}))
            if (res.status === 401) {
                logout();
                navigate("/login", { replace: true });
                return;
            }
            if (!res.ok) {
                throw new Error(data.message || "Failed to update task");
            }
            const updatedTask = data.task || {
                ...task,
                title: title,
                description: description,
                status,
            }
            alert("task updated successfully");
            navigate(`/tasks/${targetId}`, {
                replace: true,
                state: {
                    task: updatedTask, projectId,
                }
            });

        } catch (e) {
            setError(e.message || "Failed to update task");

        } finally {
            setSubmitting(false);
        }


    }
    return (
        <div className="flex min-h-dvh items-center justify-center bg-slate-100 px4"style={{backgroundImage:`url(${Bluebg})`, backgroundSize:"cover", backgroundPosition:"center", backgroundRepeat:"no-repeat"}}>
            <form className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
                <div className="space-y-1">
                     <h2 className="text-2xl font-semibold tracking-tight">Edit Task</h2>
                </div>
                <label htmlFor="task-title" className="text-sm font-medium text-slate-700">Title</label>
                <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e) => setTitle(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
                <label htmlFor="task-description" className="text-sm font-medium text-slate-700">Description</label>
                <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"  />
                <label htmlFor="task-status" className="text-sm font-medium text-slate-700">Status</label>
                <select id="task-status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" >
                    <option value="To-Do">To-Do</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Done">Done</option>
                </select>
                {error && <p>{error}</p>}
                <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Submit</button>
            </form>
        </div>
    )
}