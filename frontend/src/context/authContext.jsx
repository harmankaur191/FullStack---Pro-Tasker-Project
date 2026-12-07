import { useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext(null);

export default function AuthContextProvider({children}){
    const [isLoggedIn, setIsLoggedIn] = useState(()=>Boolean(localStorage.getItem("token")));
    const [token, setToken] = useState(()=> localStorage.getItem("token"));

    function login(newToken){
        localStorage.setItem("token",newToken);
        setToken(newToken);
        setIsLoggedIn(true);
    }
    function logout(){
        localStorage.removeItem("token");
        setToken(null);
        setIsLoggedIn(false);
    }
    

    return<AuthContext.Provider value={{isLoggedIn, setIsLoggedIn, token, login, logout}}>{children}</AuthContext.Provider>
}