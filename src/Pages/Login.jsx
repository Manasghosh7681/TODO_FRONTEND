import LoginForm from "../Component/LoginForm/LoginForm"
import { useContext, useState } from "react"
import { msg, RegularExp } from "../Constant/RegularExpression"
import { useNavigate } from "react-router-dom"
import { api, apipaths } from "../Config/api"
import { AuthContext } from "../Component/AuthContext"
import { Toaster } from "../Component/Toast/Toaster"

const Login = () => {
    const [user, setUser] = useState({ email: '', password: '' })
    const [msag, setMsg] = useState("")
    const navigate = useNavigate()
    const [show,setShow]=useState()
    const { login } = useContext(AuthContext)
    const handleLogin = async () => {
        if (!user.email) {
            setMsg('Please enter email')
            return
        }

        if (!user.email.match(RegularExp.email)) {
            setMsg(msg.email)
            return
        }
        // if (!user.password) {
        //     setMsg('Please enter password')
        //     return
        // }

        // if (!user.password.match(RegularExp.password)) {
        //     setMsg(msg.password)
        //     return
        // }

        try {
            const payload = {
                email: user.email,
                password: user.password
            }
            const response = await api.post(apipaths.login, payload)
            console.log('Login response', response)
            if (response.data.success) {
                console.log('Login succesfull')
                localStorage.setItem('User', JSON.stringify(user.email))
                const data = response.data.data
                sessionStorage.setItem('Authtoken', data.authToken)
                sessionStorage.setItem('Refreshtoken', data.RefreshToken)
                login()
                navigate('/home')
            }
        } catch (err) {
            setShow(true)
            setMsg(err.response.data.message)
            console.log(err.message)
        }
    }
    return (
        <>
        {
            show &&(
                <Toaster type='Error' onClose={()=>setShow(false)} msg={msag}/>
            )
        }
            <LoginForm data={setUser}>
                <p className="text-danger ">{msag}</p>
                <button onClick={handleLogin} className="btn btn-primary ">Login</button>
            </LoginForm>
        </>
    )
}
export default Login;