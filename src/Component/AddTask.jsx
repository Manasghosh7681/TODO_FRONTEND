import React, { useState } from 'react';
import { Toaster } from './Toast/Toaster';
import { api, apipaths } from '../Config/api';



const AddTask = ({ check }) => {
    const [task, setTask] = useState({ task: '', time: "" })
    const [showToast, setShowToast] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        if (name == 'task') {
            setTask((prev) => ({ ...prev, task: value }))
        } else if (name == 'time') {
            setTask((prev) => ({ ...prev, time: value }))
        }

    }
    const handleAdd = async () => {
        const user = JSON.parse(localStorage.getItem('User'))
        if (!user) return
        try {
            const res = await api.post(apipaths.addTask, { task: task.task, time: task.time, user })
            if (res.data.success) {

                setShowToast(true)

                check()
                setTask({ task: '', time: '' });
                console.log("This is a time task", task.task, task.time)
            }
        } catch (err) {
            console.log(err.message)
        }

    }
    return (
        <div className="mt-3 border py-2 ms-2">
            <div className="col-md-4 mt-2 ms-2">
                <input type="text" placeholder='Enter your task' value={task.task} className='form-control' name='task' onChange={handleChange} />

            </div>
            <div className="col-md-2 mt-2 ms-2">
                <label className='form-label'>Time</label>
                <input type="time" className='form-control' value={task.time} name='time' onChange={handleChange} />
            </div>
            <div className="col-md-3 mt-2 ms-2">
                <button className='btn btn-primary' onClick={handleAdd}>Add Task</button>
            </div>
            {showToast && (
                <Toaster type='Success' msg='Task added' onClose={() => { setShowToast(false) }} />
            )}
        </div>
    )
}
export default AddTask;