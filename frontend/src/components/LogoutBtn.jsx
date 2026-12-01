//import modules
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';

//logout button sends user back to login page and deletes auth token
export default function LogoutBtn() {

    const nav = useNavigate();

    const handleLogout = () => {
        console.log('logged out');
        sessionStorage.removeItem('authToken');
        nav('/');
    }

    return (
        <>
        <Button variant='danger' onClick={handleLogout}>Logout</Button>
        </>
    );
}