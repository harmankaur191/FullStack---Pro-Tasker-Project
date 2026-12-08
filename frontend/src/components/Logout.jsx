import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router";

export default function Logout(){
    const {isLoggedIn, logout} = useContext(AuthContext);
    const navigate = useNavigate();
    if(!isLoggedIn){
        return null;
    }
    function handleLogout(){
        if(isLoggedIn){
            logout();
            navigate("/login", {replace: true});
            
        }
        
    }


    return(
        <button type="button" className="text-white" onClick={handleLogout}>
            Logout
        </button>
    )
}