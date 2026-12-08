import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "../context/authContext";
import { createTask } from "../utils/fetchTasks";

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
        <div >
            <form className=" flex flex-col p-5" onSubmit={handleSubmit}>
                <label htmlFor="task-title">Title</label>
                <input type="text" value={title} id="title" placeholder="Enter title" onChange={(e)=>setTitle(e.target.value)}/>
                <label htmlFor="task-description">Description</label>
                <input type="text" value={description} id="description" placeholder="Enter description" onChange={(e)=>setDescription(e.target.value)}/>
                <label htmlFor="task-status">Status</label>
                <select id="task-status" value={status} onChange={(e)=> setStatus(e.target.value)}>
                    <option value="To-Do">To-Do</option>
                     <option value="In-Progress">In-Progress</option>
                    <option value="Done">Done</option>
                </select>
                {error && <p>{error}</p>}
                <button type="submit" disabled={submitting} className="py-2 px-3 rounded-sm">Add</button>
            </form>
        </div>
    )
}