
import { Navigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { useContext } from "react";
const ProtectedRoutes=({children})=>{
    const {isAuthenticated}=useContext(AuthContext)
    console.log("login context",isAuthenticated)
    if(isAuthenticated){
        return children
    }else{
        return <Navigate to='/login'/>
    }
}
export  default ProtectedRoutes;