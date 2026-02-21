import { useState } from "react";
import { AuthContext } from "./AuthContext";
export const AuthContextProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!sessionStorage.getItem('Authtoken')
    )
    

    const login = () => {
        setIsAuthenticated(true)
        
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, login }}>
            {children}
        </AuthContext.Provider>
    )
}