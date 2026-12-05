import { Link } from "react-router";
import RegistrationForm from "./RegistrationForm";

export default function Homepage(){
    return(<div>
        <h1>Welcome</h1>
        <Link to='/register'>Register</Link>
        <Link to='/login'>LogIn</Link>
    </div>
        
    )
}