import { useContext } from "react"
import { AuthContext } from "../context/authContext"
import { Link, useNavigate } from "react-router";

import { useState } from "react";
import { useEffect } from "react";
import getTasks from "../utils/fetchTasks";
import { useCallback } from "react";
import handleDeleteProject from "../utils/handleDeleteProject";
import bgimage from '../assets/bg.jpeg'
import dashboardbg from '../assets/dashboardbg.png';

// Base API URL loaded from vite environment variables
const API_URL = import.meta.env.VITE_API_URL
export default function Dashboard() {
    // access token, user info and logout from AuthContext
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    //prjects list and initial fetch states
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    //per project expansion, task loading, error states
    const [expandedProjectId, setExpandedProjectId] = useState(() => new Set());
    const [tasksByProject, setTaskByProject] = useState({});
    const [TaskLoading, setTaskLoading] = useState(null);
    const [taskError, setTaskError] = useState({});
    const [deletingProjectId, setDeletingProjectId] = useState(null);

    //Clears auth session and redirects to login without keeping protect history
    const handleAuthorized = useCallback(() => {
        logout();
        navigate("/login", { replace: true });

    }, [logout, navigate]);

    //Fetch user projects on mount or when auth change
    useEffect(() => {


        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        //abort in-process request if the component unmounts or changes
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

                //redirect to login if session token is expired or invalid/unauthorized
                if (res.status === 401) {
                    logout();
                    navigate("/login", { replace: true });
                    return;
                }
                const data = await res.json().catch(() => ({}));
                if (!res.ok) {
                    throw new Error(data.message);
                }
               
                //store projects state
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

    //Deletes a project via API helper and removes it from local state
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

    //toggles a project's task drawer and fetches its task on expansion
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

        //skip fetching if tasks are already fetches or the project was collapsed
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
    //show loading placeholder while initla projects request is in-process
    if (loading) {
        return <p>Loading projects...</p>
    }

    return (

        <div style={{ backgroundImage: `url(${dashboardbg})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }} className="min-h-screen flex flex-col p-5 bg-cover gap-5">
            {/* headers */}
            <h1>Hi, {user?.username}!</h1>
            {/* display error if error occurs fetching user info*/}
            {error && <p className="text-red-800">{error }</p>}

            {/* section header and link to create new project */}
            <div className="flex flex-inline justify-between">
                <h2 className="">Your Projects</h2>
                <Link to="/projects/new" className="addTask">Add Project</Link>
            </div>

            {/* if no projects found, render no projects found */}
            {(projects.length === 0) ? <div className="text-slate-700 text-lg font-semibold">
                No Projects found!
            </div> :
                <section >
                    {/* column headers for project rows */}
                     <div className="grid grid-cols-3 items-center px-5 gap-10 font-bold text-lg">
                        <div className="flex self-center">Title</div>
                        <div>Description</div>
                        <div className="flex self-start">Actions</div>
                    </div>
                    {/* Projects list */}
                    <ul className="flex flex-col gap-2 ">
                       
                        {projects.map((project) => {
                            const isExpanded = expandedProjectId.has(project._id);
                            const tasks = tasksByProject[project._id] || [];
                            const isDeleting = deletingProjectId === project._id;
                            return (
                                <li key={project._id} className="flex flex-col justify-between p-5 border-1 border-gray-400 rounded-md bg-white">

                                    {/* Project details row and action buttons */}
                                    <div className="grid grid-cols-3 gap-10 justify-between">
                                        <div className="flex gap-5">
                                            <button type="button" onClick={() => handleToggleProject(project._id)}>
                                                <h4>{project.title}</h4>
                                            </button>
                                        </div>
                                        <div className="description">

                                            {project.description}
                                        </div>

                                        <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-3 md:gap-5">
                                            <Link to={`/projects/${project._id}/tasks`} className="bg-blue-600 px-3 py-1 rounded-md text-white"> Add Task</Link>
                                            <Link to={`/projects/${project._id}/edit`} state={{ project }} className="bg-gray-700 px-3 py-1 rounded-md text-white">Edit</Link>
                                            <button type="button" onClick={() => onDeleteProject(project._id)} disabled={isDeleting} className="bg-red-600  py-1 px-3 rounded-md text-white">Delete</button>
                                            {/* {isDeleting ? "Deleting": "Delete"} */}
                                        </div>
                                    </div>
                                    {/* Collapsible tasks drawer for this project */}
                                    {isExpanded && (
                                        <div className=" justify-between">
                                            {TaskLoading === project._id && <p>Loading tasks ...</p>}
                                            {taskError[project._id] && (<p>{taskError[project._id]}</p>)}
                                            {TaskLoading !== project._id && !taskError[project._id] && (tasks.length === 0 ?
                                                (<p>No Tasks for this project</p>) : (
                                                    <ul className="flex flex-col gap-3 ">
                                                        Tasks
                                                        {tasks.map((task) => (
                                                            <li key={task._id} className="flex border-1 border-gray-400 p-2 rounded-md justify-between gap-2">
                                                                <Link to={`/tasks/${task._id}`} state={{ task, projectId: project._id }} className="w-full grid grid-cols-3 justify-between"><span> {task.title}</span>

                                                                    <p> <span>{task.description}</span></p>

                                                                    <section className="flex flex-inline gap-1">
                                                                        <p>
                                                                            <span>{task.status}</span>
                                                                        </p>
                                                                        {/* <p className="text-sm font-medium text-slate-700">Due Date:
                                                                            <span>{task.status}</span>
                                                                        </p> */}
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
                </section>}
        </div>
    )
}