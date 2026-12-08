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

    const [expandedProjectId, setExpandedProjectId] = useState(()=>new Set());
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

    async function onDeleteProject(projectId){
        setDeletingProjectId(projectId);
        try{
            await handleDeleteProject(projectId, token);
            setProjects((prev)=>prev.filter((p)=> p._id!== projectId));
        }catch(error){
            alert(error.message || "Failed to delete project");
        }finally{
            setDeletingProjectId(null);
        }
    }
    async function handleToggleProject(projectId) {
        const expand = !expandedProjectId.has(projectId);

        setExpandedProjectId((prev)=>{
            const next = new Set(prev);
            if(next.has(projectId)){
                next.delete(projectId);
            }else{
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
        <div>
            <h1>Hi, {user?.username}!</h1>
            {error && <p>{error}</p>}

           <Link to="/projects/new">Add Project</Link>
            <section>
                <h2>Projects</h2>

                <ul>
                    {projects.map((project) => {
                        const isExpanded = expandedProjectId.has(project._id);
                        const tasks = tasksByProject[project._id] || [];
                        const isDeleting = deletingProjectId === project._id;
                        return (
                            <li key={project._id} className="flex flex-col justify-between px-5">
                                <button type="button" onClick={() => handleToggleProject(project._id)}>{project.title}</button>
                                <Link to={`/projects/${project._id}/tasks`}> Add Task</Link>
                                <Link to={`/projects/${project._id}/edit`} state={{project}}>Edit</Link>
                                <button type="button" onClick={()=>onDeleteProject(project._id)} disabled={isDeleting}>Delete</button>
                                {isDeleting ? "Deleting": "Delete"}
                                {isExpanded && (
                                    <div>
                                        {TaskLoading === project._id && <p>Loading tasks ...</p>}
                                        {taskError[project._id] && (<p>{taskError[project._id]}</p>)}
                                        {TaskLoading !== project._id && !taskError[project._id] && (tasks.length === 0 ?
                                            (<p>No Tasks for this project</p>) : (
                                                <ul>
                                                    {tasks.map((task) => (
                                                        <li key={task._id}>{task.title}</li>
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