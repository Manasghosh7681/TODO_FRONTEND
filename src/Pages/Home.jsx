
import { useState } from 'react';
import AddTask from '../Component/AddTask';
import ShowTask from '../Component/ShowTask';


const Home = () => {
    const [flag, setFlag] = useState(0)
    const handleTask = () => {
        setFlag((prev) => prev + 1)
    }

    return (
        <>
            <h3 className='text-center my-3 text-primary'>Todo Application</h3>
            <div className="row">

                <AddTask check={handleTask} />

            </div>
            <div className="row">
                <ShowTask refresh={flag} />
            </div>
        </>
    )
}
export default Home;