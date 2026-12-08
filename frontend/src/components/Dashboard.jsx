import { useContext } from "react"
import { AuthContext } from "../context/authContext"
import { Link, useNavigate } from "react-router";

import { useState } from "react";
import { useEffect } from "react";
import getTasks from "../utils/fetchTasks";
import { useCallback } from "react";
import handleDeleteProject from "../utils/handleDeleteProject";


const API_URL = import.meta.env.VITE_API_URL
export default function Dashboard() {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [expandedProjectId, setExpandedProjectId] = useState(() => new Set());
    const [tasksByProject, setTaskByProject] = useState({});
    const [TaskLoading, setTaskLoading] = useState(null);
    const [taskError, setTaskError] = useState({});
    const [deletingProjectId, setDeletingProjectId] = useState(null);

    const handleAuthorized = useCallback(() => {
        logout();
        navigate("/login", { replace: true });

    }, [logout, navigate]);

    useEffect(() => {


        if (!token) {
            navigate("/login", { replace: true });
            return;
        }
        const controller = new AbortController();
        async function fetchProjects() {
            setLoading(true);
            setError("");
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
                const data = await res.json().catch(() => ({}));
                if (!res.ok) {
                    throw new Error(data.message);
                }
                console.log(data);

                setProjects(data.projects);
            } catch (e) {
                if (e.name !== "AbortError") {
                    setError(e.message || "Failed to load projects");
                }
            }
            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }

        }
        fetchProjects();
        return () => controller.abort();
    }, [token, logout, navigate]);

    async function onDeleteProject(projectId) {
        setDeletingProjectId(projectId);
        try {
            await handleDeleteProject(projectId, token);
            setProjects((prev) => prev.filter((p) => p._id !== projectId));
        } catch (error) {
            alert(error.message || "Failed to delete project");
        } finally {
            setDeletingProjectId(null);
        }
    }
    async function handleToggleProject(projectId) {
        const expand = !expandedProjectId.has(projectId);

        setExpandedProjectId((prev) => {
            const next = new Set(prev);
            if (next.has(projectId)) {
                next.delete(projectId);
            } else {
                next.add(projectId);
            }
            return next;
        });
        if (tasksByProject[projectId] || !expand) return;

        setTaskLoading(projectId);
        setTaskError((prev) => ({
            ...prev, [projectId]: ""
        }));
        try {
            const tasks = await getTasks(projectId, token);
            setTaskByProject((prev) => ({ ...prev, [projectId]: tasks }));
        } catch (e) {
            if (e.status === 401) {
                handleAuthorized();
                return;

            }
            setTaskError((prev) => ({
                ...prev, [projectId]: e.message,
            }));
        } finally {
            setTaskLoading((prev) => (prev === projectId ? null : prev));
        }
    }
    if (loading) {
        return <p>Loading projects...</p>
    }

    return (
        <div className="flex flex-col p-5 gap-5">
            <h1>Hi, {user?.username}!</h1>
            {error && <p>{error}</p>}
            <div className="flex flex-inline justify-between">
                <h2 className="">Your Projects</h2>
                <Link to="/projects/new" className="addTask">Add Project</Link>
            </div>
            <section>


                <ul className="flex flex-col gap-2 ">
                    {projects.map((project) => {
                        const isExpanded = expandedProjectId.has(project._id);
                        const tasks = tasksByProject[project._id] || [];
                        const isDeleting = deletingProjectId === project._id;
                        return (
                            <li key={project._id} className="flex flex-col justify-between p-5 border-1 border-gray-400 rounded-md">
                                <div className="flex flex-inline gap-10 justify-between">
                                    <div className="flex gap-5">
                                        <button type="button" onClick={() => handleToggleProject(project._id)}>
                                            <h4>{project.title}</h4>
                                        </button>
                                    </div>
                                    <div className="description">

                                        {project.description}
                                    </div>



                                    <div className="flex gap-5">
                                        <Link to={`/projects/${project._id}/tasks`} className="bg-blue-600 px-3 py-1 rounded-md text-white"> Add Task</Link>
                                        <Link to={`/projects/${project._id}/edit`} state={{ project }} className="bg-green-600 px-3 py-1rounded-md text-white">Edit</Link>
                                        <button type="button" onClick={() => onDeleteProject(project._id)} disabled={isDeleting} className="bg-red-600  py-1 px-3 rounded-md text-white">Delete</button>
                                        {/* {isDeleting ? "Deleting": "Delete"} */}
                                    </div>
                                </div>
                                {isExpanded && (
                                    <div>
                                        {TaskLoading === project._id && <p>Loading tasks ...</p>}
                                        {taskError[project._id] && (<p>{taskError[project._id]}</p>)}
                                        {TaskLoading !== project._id && !taskError[project._id] && (tasks.length === 0 ?
                                            (<p>No Tasks for this project</p>) : (
                                                <ul className="flex flex-col gap-3 ">
                                                    Tasks
                                                    {tasks.map((task) => (
                                                        <li key={task._id} className="flex border-1 border-gray-400 p-2 rounded-md justify-between gap-2">
                                                            <Link to={`/tasks/${task._id}`} state={{ task, projectId: project._id }}>{task.title}
                                                            
                                                                <p>{task.description}</p>
                                                               
                                                            <section className="flex flex-inline">
                                                                <p>Status:
                                                                   <span>{task.status}</span>
                                                                </p>
                                                                <p>Due Date:
                                                                   <span>{task.status}</span>
                                                                </p>
                                                            </section>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )
                                        )}

                                    </div>
                                )}

                            </li>

                        )
                    })}

                </ul>
            </section>
        </div>
    )
}