import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/authContext";
import Logout from "./Logout";

export default function Navbar() {
    // read authentication status from AuthContext
    const { isLoggedIn } = useContext(AuthContext);

    // Hide the navbar completely for aunauthicated users/not logged
    if (!isLoggedIn) {
        return null;
    }
    return (
         
        <nav className=" text-white py-5 flex flex-inline justify-between px-6 font-semibold">
            <div className="font-bold text-lg">Pro-Tasker</div>
            <Logout />
        </nav>
    );
}