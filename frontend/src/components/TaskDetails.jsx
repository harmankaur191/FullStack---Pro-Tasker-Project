const API_URL = import.meta.env.VITE_API_URL
import { useContext, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";


export default function TaskDetails() {
    const { taskId } = useParams();
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const task = location.state?.task;
    const projectId = location.state?.projectId || task?.projectId;
    const [deleting, setDeleting] = useState(false);

    if (!task) {
        return (<div className="min-h-screen bg-gray-50 flex items-center p-6">
            <p>Task details not found.</p>
            <Link to="/dashboard" className="inline-block rounded-lg bg-gray-900 px-3 py2 text-sm font-medium text-white hover:bg-gray-800">
                Back to dashboard
            </Link>
        </div>
        )
    }
    async function handleDeleteTask() {
        if (!token) {
            logout();
            navigate("/login", { replace: true });
            return;
        }
        setDeleting(true);

        try {
            const res = await fetch(`${API_URL}/api/tasks/${task._id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (res.status === 401) {
                logout();
                navigate("/login", { replace: true });
                return;
            }
            const data = await res.json().catch(()=>({}));
            if(!res.ok){
                throw new Error(data.message || "Failed to delete task");
            }
            alert("Task deleted successfully");
            navigate("/dashboard",{replace:true});

        } catch (e) {
            alert(e.message || "Failed to delete task");
        }
        finally{
            setDeleting(false);
        }
    }
   

    return (
        <div className="min-h-screen bg-gray-50 flex items-center p-6">
            <div className="mx-auto w-full max-w-xl rounded-lg border border-gray-300 bg-white p-6 shadow-sm space-y-5 justify-center">

                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Back to Dashboard</Link>
                    <div className="flex gap-2">
                        <Link className="text-base font-medium text-gray-600 hover:text-gray-900 py-1 px-2 bg-gray-200 rounded-lg" to={`/tasks/${task._id}/edit`} state={{task}} >Edit</Link>
                        <button className="text-base font-medium text-gray-600 hover:text-gray-900  bg-gray-200 py-1 px-2 rounded-lg" onClick={handleDeleteTask}>Delete</button>

                    </div>

                </div>
                <div className="space-y-1">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                        Task Details
                    </p>
                    <h2 className="text-xl font-semibold text-gray-900">
                        {task.title}
                    </h2>
                </div>


                <section className="flex flex-col gap-3 border-gray-200 pt-4 text-sm ">
                    <div>
                        <span className="font-medium text-gray-700">
                            Description:
                        </span>
                        <span className="text-gray-600">
                            {task.description}
                        </span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-700">
                            Status:
                        </span>
                        <span className="text-gray-600">
                            {task.status}
                        </span>
                    </div>

                </section>

            </div>
        </div>
    )
}