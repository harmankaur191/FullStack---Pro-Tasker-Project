export default function Logout(){
    function handleLogout(){
        const token = localStorage.getItem("token");
        if(token){
            localStorage.removeItem("token");
        }
        
    }


    return(
        <button type="button" onClick={handleLogout}>

        </button>
    )
}