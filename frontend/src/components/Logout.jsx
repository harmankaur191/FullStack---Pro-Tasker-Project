import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router";

export default function Logout(){
     //access authentication state and logout function updates from AuthContext
    const {isLoggedIn, logout} = useContext(AuthContext);
    const navigate = useNavigate();

    
    if(!isLoggedIn){
        return null;
    }
    function handleLogout(){
        //if user is logged in, perform logout when button is clicked
        if(isLoggedIn){
            logout();
            //redirect to login once logged out
            navigate("/login", {replace: true});
            
        }
        
    }


    return(
        
        <button type="button" className="text-white" onClick={handleLogout}>
            Logout
        </button>
    )
}