import {  useEffect, useState } from "react";
import UpdateModal from "./Modal/UpdateModal";
import { api, apipaths } from "../Config/api";


const ShowTask = ({ refresh }) => {
    const [task, setTask] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [id, setId] = useState()
    const [version,setVersion]=useState(0)
    
    
    useEffect(() => {
        const user=JSON.parse(localStorage.getItem('User'))
        if(!user) return
        const fetchTask = async () => {
            try {
                const res = await api.post(apipaths.showTask,{user})
                if (res.data.success) {
                    setTask(res.data.data)
                }
            } catch (err) {
                console.log(err.message)
            }
        }
        fetchTask()
    }, [refresh, showModal,version])

    const deleteTask = async (id) => {
        try {
            await api.post(apipaths.deleteTask, { id })
        setVersion((prev)=>prev+1)
        } catch (err) {
            console.log(err.message)
        }
    }
    return (
        <>
            <div className="row mt-3 ms-2 border py-3">
                {task.length == 0 ?
                    <label className="form-label text-info">No Task</label>
                    :
                    task.map((ele, index) => {
                        return (

                            <div key={ele.id} className="border py-2 mb-2">
                                <label className="form-label text-info col-md-9">{index + 1}-{ele.task}</label>
                                <label className="form-label text-info col-md-9">{ele.time}</label>
                                <button className=" btn btn-warning col-md-1 mx-2" onClick={() => { setShowModal(true), setId(ele.id) }}>Update</button>
                                <button className=" btn btn-danger col-md-1 mx-2" onClick={() => { deleteTask(ele.id) }}>Delete</button>
                            </div>

                        )
                    })
                }

            </div>
            {
                showModal && (
                    <UpdateModal onClose={() => setShowModal(false)} id={id} />
                )
            }</>
    )
}
export default ShowTask;