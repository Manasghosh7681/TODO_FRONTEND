import { useEffect, useRef } from "react"
import styles from './Toaster.module.css'

export const Toaster = ({ msg, type, onClose }) => {
    let color = ''
    if (type == 'Success') {
        color = 'text-primary'
    } else if (type == 'Warning') {
        color = 'text-warning'
    } else if (type == 'Error') {
        color = 'text-danger'
    }

    const toastRef = useRef(null)
    useEffect(() => {
        if (toastRef.current) {
            clearTimeout(toastRef.current)
        }
        toastRef.current=setTimeout(() => {
            onClose()
        }, 3000)

        return ()=>clearTimeout(toastRef.current)

    }, [onClose])
    return (
        <>
            <div className="position-fixed top-0 mt-3 end-0">
                <div className={`border rounded me-3 bg-light px-3 ${styles.toast}`}>
                    <p className={color}>{msg}</p>
                </div>
            </div>
        </>
    )
}