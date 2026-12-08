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



    return (
        <div className="min-h-screen bg-gray-50 flex items-center">
        <div className="mx-auto w-full max-w-xl rounded-lg border border-gray-300 bg-white p-6 shadow-sm space-y-5 justify-center">
            
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                    Back to Dashboard</Link>
                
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