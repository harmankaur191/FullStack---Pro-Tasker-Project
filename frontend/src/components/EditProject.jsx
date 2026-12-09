const API_URL = import.meta.env.VITE_API_URL
import { useContext, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import Bluebg from '../assets/bluebg.png'
import { Link } from "react-router";
export default function EditProject() {

    const { projectId } = useParams();
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const project = location.state?.project;
    const targetId = project?._id || projectId;
    const [title, setTitle] = useState(project?.title || "");
    const [description, setDescription] = useState(project?.description || "");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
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
            setSubmitting(false);
        }


    }
    return (
        <div className="flex min-h-dvh items-center justify-center bg-slate-100 px4" style={{ backgroundImage: `url(${Bluebg})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
            <form className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
                <div className="space-y-1"><h2>Edit Project</h2>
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