

const LoginForm = ({ children, data }) => {

    const handleChange = (e) => {
        const { name, value } = e.target
        data(
            (prev) => ({ ...prev, [name]: value })
        )
    }
    return (
        <>
            <div style={{ width: '450px' }} className="mx-auto border rounded bg-light">
                <h5 className="text-center text-primary">Login Here</h5>
                <div className="mx-3">
                    <label className='form-label'>Enter Email</label>
                    <input type="text" className='form-control' name='email' onChange={handleChange} />
                </div>
                <div className="mx-3">
                    <label className='form-label'>Enter Password</label>
                    <input type="password" className='form-control' name='password' onChange={handleChange} />
                </div>
                <div className="mx-3 mt-2">
                    {children}
                </div>
            </div>
        </>
    )
}
export default LoginForm;