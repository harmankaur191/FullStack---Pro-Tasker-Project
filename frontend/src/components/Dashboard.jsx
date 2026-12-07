import { useContext } from "react"
import { AuthContext } from "../context/authContext"

export default function Dashboard(){
const {user, token} = useContext(AuthContext);
console.log(user);




    return(
        <div>
            <h1>{user.username}</h1>
        </div>
    )
}