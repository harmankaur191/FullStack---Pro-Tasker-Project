
import { useContext, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import Bluebg from '../assets/bluebg.png'
import { Link } from "react-router";

//Base API URL
const API_URL = import.meta.env.VITE_API_URL
export default function EditProject() {
    //Route parameter, auth context and react router navigation/location helpers
    const { projectId } = useParams();
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    //Read and store project passed via React Router state
    const project = location.state?.project;
    const targetId = project?._id || projectId;
    //controlled form inputs pre-filled with existing data
    const [title, setTitle] = useState(project?.title || "");
    const [description, setDescription] = useState(project?.description || "");
    //validation error states
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        //prevent default browser page reload on form submission
        e.preventDefault();
        //clear session and redirect if missin auth token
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
        //lock submit button and clear any prior error before make request
        setSubmitting(true);
        
        setError("");
        try {
            const res = await fetch(`${API_URL}/api/projects/${targetId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: title,
                    description: description
                }),
            });
            const data = await res.json().catch(() => ({}))
            //clear session and redirect if unauthorized
            if (res.status === 401) {
                logout();
                navigate("/login", { replace: true });
                return;
            }
            if (!res.ok) {
                throw new Error(data.message || "Failed to update project");
            }
            alert("project updated successfully");
            navigate("/dashboard", { replace: true });

        } catch (e) {
            setError(e.message || "Failed to update project");

        } finally {

            //re-enable submit button once the request completes
            setSubmitting(false);
        }


    }
    return (
        <div className="flex min-h-dvh items-center justify-center bg-slate-100 px4" style={{ backgroundImage: `url(${Bluebg})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
            <form className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
                <div className="flex items-center justify-between ">
                    <h2>Edit Project</h2>
                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Back to Dashboard
                    </Link></div>
                <label htmlFor="title" className="text-sm font-medium text-slate-700">Title</label>
                <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e) => setTitle(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
                <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
                <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />

                {error && <p className="text-red-800">{error}</p>}
                <button type="submit" disabled={submitting} className="mt-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 self-center">Submit</button>
            </form>
        </div>
    )
}