const API_URL = import.meta.env.VITE_API_URL

   export default async function getTasks(projectId, token){
     
        if(!projectId){
            throw new Error("projectId is required")
        }
        try{
            const res = await fetch(`${API_URL}/api/projects/${projectId}/tasks`,{
                method:'GET',
                headers:{
                    Authorization: `Bearer ${token}`
                },
                
            });
         

            const data = await res.json().catch((e)=>{}) ;
            if(!res.ok){
                throw new Error(data.message || "Failed to fetch Tasks");
            }
        
            return Array.isArray(data)?data:data.tasks?? [];
        }catch(e){
            if(e.name === "AbortError"){
                return [];
            }
            throw e;
        }
    }


    export async function createTask(projectId,taskPayload,token){
        if(!projectId){
            throw new Error("projectId is required");
        }

        const res = await fetch(`${API_URL}/api/projects/${projectId}/tasks`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`,
            },
            body: JSON.stringify(taskPayload),

        });
        const data = await res.json().catch(()=>({}));
        if(!res.ok){
            throw new Error(data.message || 'Failed to create task');
        }
        return !data.task?data:data.task;
    }