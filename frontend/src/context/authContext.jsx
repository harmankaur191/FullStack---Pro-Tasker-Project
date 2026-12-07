import { useCallback } from "react";
import { useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext(null);
function isExpired(token){
    if(!token){
        return true;
    }
    try{
        const baseUrl = token.split(".")[1];
        if(!baseUrl){
            return true;
        }
        const base=baseUrl.replace(/-/g, "+").replace(/_/g,"/");
        const payload = JSON.parse(atob(base));
        if(typeof payload.exp !== "number"){
            return false;

        }
        return Date.now() >=payload.exp *1000;
    }catch(e){
        return true;
    }
}

function getInitialToken(){
    const savedToken = localStorage.getItem("token");
    if(!savedToken) return null;
    if(isExpired(savedToken)){
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return null;
    }
    return savedToken;
}
function getInitialUser(){
    if(!getInitialToken()){
        localStorage.removeItem("user");
        return null;
    }
    const savedUser = localStorage.getItem("user");
    if(!savedUser) return null;
    try{
        return JSON.parse(savedUser);

    }catch(e){
        localStorage.removeItem ("user");
        return null;
    }
}
export default function AuthContextProvider({children}){
    const [user, setUser] = useState(getInitialUser);
    
    const [token, setToken] = useState(getInitialToken);

    const login = useCallback((newToken, userData=null)=>{
        if(isExpired(newToken)){
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
            return;
        }
       localStorage.setItem("token", newToken);
       if(userData){
        localStorage.setItem("user", JSON.stringify(userData));
       }else{
        localStorage.removeItem("user");
       }
        setToken(newToken);
        setUser(userData);
    },[]);
    const logout=useCallback(()=>{
       localStorage.removeItem("token");
       localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    },[]);
    
    const isLoggedIn = Boolean(token);
    return<AuthContext.Provider value={{token, user, isLoggedIn,login, logout}}>{children}</AuthContext.Provider>
}