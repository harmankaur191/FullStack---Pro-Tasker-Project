import { Link } from "react-router";
import RegistrationForm from "./RegistrationForm";

export default function Homepage(){
    return(<div>
        <h1 className="text-2xl">Welcome to Pro-Tasker</h1>
        <Link to='/register'>Register</Link>
        <Link to='/login'>LogIn</Link>
    </div>
        
    )
}