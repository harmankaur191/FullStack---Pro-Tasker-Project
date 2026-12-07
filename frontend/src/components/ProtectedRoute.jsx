import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Navigate } from "react-router";
import { Children } from "react";

export function ProtectedRoute({children}){
    const {isLoggedIn} = useContext(AuthContext);

    if(!isLoggedIn){
        return <Navigate to="/login" replace />;

    }
    return <>{children} </>;
}