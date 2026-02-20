

import styles from './UpdateModal.module.css'
import { useState } from "react";
import { api, apipaths } from "../../Config/api";
import { Toaster } from '../Toast/Toaster';


const UpdateModal = ({ onClose, id }) => {
    const [task, setTask] = useState({ task: '', time: "" })
    
    const handleChange = (e) => {
        const { name, value } = e.target

        if (name == 'task') {
            setTask((prev) => ({ ...prev, task: value }))
        } else if (name == 'time') {
            setTask((prev) => ({ ...prev, time: value }))
        }

    }
    const handleAdd = async () => {
        try {
            const res = await api.post(apipaths.updateTask, { id: id, task: task.task, time: task.time })
            if (res.data.success) {

            


                setTask({ task: '', time: '' });
                onClose()
                console.log("This is a time task", task.task, task.time)
            }
        } catch (err) {
            console.log(err.message)
        }

    }
    return (
        <>
            <div className={styles.overlay}>

                <div className={styles.size}>
                    <div className="d-flex align-items-center justify-content-between mx-3">
                        <h6>Update Modal</h6>
                        <div className={styles.icon} onClick={onClose}>X</div>
                    </div>

                    <div className="mt-3 border rounded py-2 mx-3">
                        <div className=" mt-2 mx-3">
                            <input type="text" placeholder='Enter your task' value={task.task} className='form-control' name='task' onChange={handleChange} />

                        </div>
                        <div className=" mt-2 mx-3">
                            <label className='form-label'>Time</label>
                            <input type="time" className='form-control' value={task.time} name='time' onChange={handleChange} />
                        </div>
                        <div className=" mt-2 mx-3">
                            <button className='btn btn-primary' onClick={handleAdd}>Add Task</button>
                        </div>
                       
                    </div>

                </div>

            </div>

        </>
    )
}
export default UpdateModal;


