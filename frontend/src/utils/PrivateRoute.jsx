//import modules
import { Outlet, Navigate} from 'react-router-dom';

//check user is authorised before letting them access the protected route
const PrivateRoutes = () => {
    const JWTauth = sessionStorage.getItem('authToken');

    return (
        JWTauth ?
            <Outlet /> : <Navigate to='/' />
    )
}

//export module
export default PrivateRoutes;