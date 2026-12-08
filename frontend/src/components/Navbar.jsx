import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/authContext";
import Logout from "./Logout";

export default function Navbar(){

    const {isLoggedIn} = useContext(AuthContext);
    return(
        <nav className="bg-black text-white py-5 flex flex-inline justify-end px-5">
            {isLoggedIn?(
                <>
                {/* // <><Link to='/dashboard'>Dashboard</Link> */}
                <Logout/>
                </>
            ):(
                <>
                    <Link to="/login">LogIn</Link>
                    <Link  to="/register">Register</Link>
                </>
            )}
            
        </nav>
    )
}