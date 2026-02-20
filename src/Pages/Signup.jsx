import Forms from "../Component/Forms/Form";
import {api,apipaths} from '../Config/api'

const SignUp = () => {
    const handleRegister = async(data) => {
        console.log('Register buuton click',data)
        try{
            const response=await api.post(apipaths.register,data)
            if(response){
                console.log('Api call data',response)
            }
        }catch(err){
            console.log(err.message)
        }
    }
   
    return (
        <>

            <Forms handleRegister={handleRegister}/>

        </>
    )
}
export default SignUp;