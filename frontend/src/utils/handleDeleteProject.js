
const API_URL = import.meta.env.VITE_API_URL
export default async function handleDeleteProject(projectId, token) {


    const res = await fetch(`${API_URL}/api/projects/${projectId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    const data = await res.json().catch(()=>{});

    if (!res.ok) {
        throw new Error(data.message)
    }
    alert("project deleted successfully");
    return data;
}