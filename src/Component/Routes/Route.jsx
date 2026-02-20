import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignUp from '../../Pages/Signup'
import Login from '../../Pages/Login'
import ProtectedRoutes from './ProtectedRoutes'
import Home from '../../Pages/Home'
const Routing = () => {
    const routes = createBrowserRouter([{
        path: '/', element: <SignUp />

    },
    { path: '/login', element: <Login /> },
    {path:'/home',element:(
        <ProtectedRoutes>
            <Home/>
        </ProtectedRoutes>
    )}
]
    )


    return <RouterProvider router={routes} />
}
export default Routing;