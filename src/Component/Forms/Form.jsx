import React, { useReducer, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { msg, RegularExp } from '../../Constant/RegularExpression';

const Forms = ({ handleRegister }) => {
    const initialValue = {
        email: '',
        password: '',
        gender: '',
        Qualification: "",
        language: [],
    }
    const reducer = (state, action) => {
        const { name, checked, value } = action
        switch (name) {
            case 'email':
            case 'password':
            case 'gender':
            case 'Qualification':
                return ({ ...state, [name]: value })
            case 'language':
                if (checked) {
                    return ({ ...state, language: [...state.language, value] })
                } {
                    return ({ ...state, language: state.language.filter((lang) => lang != value) })
                }
        }

    }
    const [state, dispatch] = useReducer(reducer, initialValue)
    const [msag, setMsg] = useState("")
    const handleValidate = () => {
        if (!state.email) {
            setMsg('Please enter email')
            return
        } if (!state.email.match(RegularExp.email)) {
            setMsg(msg.email)
            return
        } if (!state.password) {
            setMsg('Please enter password')
            return
        } if (!state.password.match(RegularExp.password)) {
            setMsg(msg.password)
            return
        }
        if(!state.gender){
            setMsg('Please select gender')
            return
        }
        if(!state.Qualification){
            setMsg('Please select Qualification')
            return
        }
        setMsg('')
        handleRegister(state)
    }

    return (
        <>
            <div className="border mx-auto w-50 rounded bg-light py-3 mx-3" >
                <h5 className='text-center text-primary'>SignUp Here</h5>
                <div className="mx-3">
                    <label className='form-label' >Enter your email</label>
                    <input type="text" value={state.email} name='email' className='form-control' placeholder='abc@gmail.com' onChange={(e) => { dispatch({ name: e.target.name, value: e.target.value }) }} />
                </div>
                <div className="mx-3">
                    <label className='form-label' name='password'>Enter your Password</label>
                    <input type="password" value={state.password} className='form-control' placeholder='Aa123#' name='password' onChange={(e) => { dispatch({ name: e.target.name, value: e.target.value }) }} />
                </div>
                <div className="mx-3">
                    <label className='form-label  me-2' >Gender</label>
                    <input type="radio" className='form-check-input ' checked={state.gender == 'Male'} name='gender' onChange={(e) => { dispatch({ name: e.target.name, value: e.target.value }) }} value='Male' /><label className="form-check-label me-2">Male</label>
                    <input type="radio" className='form-check-input' checked={state.gender == 'Female'} name='gender' onChange={(e) => { dispatch({ name: e.target.name, value: e.target.value }) }} value='Female' /><label className="form-check-label">Female</label>
                </div>
                <div className="mx-3">
                    <div className="form-label"  >Qualification</div>
                    <select className='form-select' value={state.Qualification} name='Qualification' onChange={(e) => { dispatch({ name: e.target.name, value: e.target.value }) }}>
                        <option >--Select--</option>
                        <option value="ten">10th</option>
                        <option value="plusTwo">12th</option>
                        <option value="Graduation">Graduation</option>
                        <option value="Master degree">Master degree</option>
                    </select>
                </div>
                <div className="mx-3">
                    <div className="form-label" name='language'>Language</div>
                    <input type="checkbox" className='form-check-input' checked={state.language.includes('Hindi')} value='Hindi' onChange={(e) => { dispatch({ name: 'language', checked: e.target.checked, value: e.target.value }) }} /><label className='form-label'>Hindi</label>
                    <input type="checkbox" className='form-check-input' checked={state.language.includes('English')} value='English' onChange={(e) => { dispatch({ name: 'language', checked: e.target.checked, value: e.target.value }) }} /><label className='form-label'>English</label>
                    <input type="checkbox" className='form-check-input' checked={state.language.includes('Odia')} value='Odia' onChange={(e) => { dispatch({ name: 'language', checked: e.target.checked, value: e.target.value }) }} /><label className='form-label'>Odia</label>
                </div>
                <div className="mx-3 ">
                    <p className='text-danger'>{msag}</p>
                    <button onClick={handleValidate} className='btn btn-primary '>Register</button>

                </div>

                <NavLink to='/login' className='mx-3'>Login</NavLink>
            </div>
        </>
    )
}
export default Forms;