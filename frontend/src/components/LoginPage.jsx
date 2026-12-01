//import dependencies
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

//show only the login form by default. toggle registration form with state
//upon receiving the JWT back from the server it is stored in session storage for easier reuse
export default function LoginPage() {

    const [registerOpen, setRegisterOpen] = useState(false);
    
    const nav = useNavigate();

    const registerFormOpen = () => {
        setRegisterOpen(current => !current);
    }

    const checkRegister = async () => {
        event.preventDefault();
        const password1 = document.getElementById('register_password1').value;
        const password2 = document.getElementById('register_password2').value;
        
        if (password1 === password2) {
            const registerData = {
                email: document.getElementById('register_username').value,
                password: password1,
            }

            const response = await fetch('http://localhost:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(registerData),
            });

            if (response.ok) registerFormOpen();
        }
    }

    const userLogin = async () => {
        event.preventDefault();

        const loginData = {
            email: document.getElementById('username').value,
            password: document.getElementById('password').value,
        }

        console.log('loginData is ', loginData);

        const response = await axios.get('http://localhost:8000/login', {
            params: {
            email: document.getElementById('username').value,
            password: document.getElementById('password').value,
            }
        });

        console.log('login response is ', response);

        const token = response.data.token;

        if (response.status === 200) {
            sessionStorage.setItem('authToken', token);

            nav('/dashboard');
        } else if (response.status != 200) {
            alert('Login failed.');
        }
    }

    return (
        <>
            <h1>Please log in</h1>

            <br /><br />

            <form>
                <label htmlFor='username'></label>
                <input id='username' title='username' type='email' placeholder='example@gmail.com'></input>
                <label htmlFor='password'></label>
                <input id='password' title='password' type='password' placeholder='password'></input>
                <Button variant='success' type='submit' onClick={userLogin}>Enter</Button>
            </form>
            
            <br />
            
            <p>New here? Please register first!</p>
            
            <p><Button variant='primary' onClick={registerFormOpen}>Register here</Button></p>

            {registerOpen ?
                <>
                    <form>
                        <label htmlFor='register_username'></label>
                        <input id='register_username' title='register_username' type='email' placeholder='example@gmail.com'></input>
                        <label htmlFor='register_password1'></label>
                        <input id='register_password1' title='register_password1' type='password' placeholder='password'></input>
                        <label htmlFor='register_password2'></label>
                        <input id='register_password2' title='register_password2' type='password' placeholder='repeat password'></input>
                        <Button variant='success' type='submit' onClick={checkRegister}>Enter</Button>
                    </form>
                </>
                
                : null
            }
        </>
    )
}
