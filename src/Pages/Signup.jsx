import Forms from "../Component/Forms/Form";
import { api, apipaths } from '../Config/api'
import { Toaster } from "../Component/Toast/Toaster";
import { useState } from "react";

const SignUp = () => {
    const [show, setShow] = useState(false)
    const [msg, setmsg] = useState("")
    const [type, setType] = useState()
    const handleRegister = async (data) => {
        console.log('Register buuton click', data)
        try {
            const response = await api.post(apipaths.register, data)
            if (response.data.success) {
                setmsg(response.data.message)
                setShow(true)
                setType('Success')
                console.log('Api call data', response)
            } else {
                setShow(true)
                setmsg(response.data.message)
                setType('Warning')
            }
        } catch (err) {
            setShow(true)
            setType("Warning")

            if (err.response) {
                setmsg(err.response.data.message)
            } else {
                setmsg("Something went wrong")
            }
            console.log(err.message)
        }
    }

    return (
        <>

            <Forms handleRegister={handleRegister} />
            {
                show && (
                    <Toaster type={type} msg={msg} onClose={() => { setShow(false) }} />
                )
            }

        </>
    )
}
export default SignUp;