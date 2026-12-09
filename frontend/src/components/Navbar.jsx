import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/authContext";
import Logout from "./Logout";

export default function Navbar(){

    const {isLoggedIn} = useContext(AuthContext);
    if(!isLoggedIn){
        return null;
    }
    return(

        <nav className=" text-white py-5 flex flex-inline justify-between px-6 font-semibold">
            <div className="font-bold text-lg">Pro-Tasker</div>
            
            {isLoggedIn?(
                <>
                {/* // <><Link to='/dashboard'>Dashboard</Link> */}
                <Logout/>
                </>
            ):(
                <>
                    {/* <Link to="/login">LogIn</Link>
                    <Link  to="/register">Register</Link> */}
                </>
            )}
            
        </nav>
    )
}