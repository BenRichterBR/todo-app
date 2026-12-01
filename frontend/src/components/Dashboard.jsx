//import dependencies
import Button from 'react-bootstrap/Button';
import { useState, useEffect } from 'react';
import axios from 'axios';
import ToDoViewer from './ToDoViewer';
import LogoutBtn from './LogoutBtn';
import { useNavigate } from 'react-router-dom';

/**
 * display all ToDos as a list. 
 * add state to toggle input for adding a new ToDo, then posting it to the server.
 * fetch existing ToDos.
 */
export default function Dashboard() {

    const [addNewOpen, setAddNewOpen] = useState(false);

    const [allToDo, setAllToDo] = useState([]);

    const JWTauth = sessionStorage.getItem('authToken');

    const nav = useNavigate();

    useEffect(() => {
        fetchAllToDos();
    }, []);

    const toDoOpen = () => {
        setAddNewOpen(current => !current);
    }

    const newToDo = async () => {
        event.preventDefault();

        const description = document.getElementById('description').value;

        axios.post('http://localhost:8000/login/dashboard/create', 
            { description: description },
            { headers: {
                Authorization: 'Bearer ' + JWTauth,
                'Content-Type': 'application/json'
            }}
        )
        .then((response) => {
            if (response.status === 201) {
                fetchAllToDos();
                document.getElementById('description').value = '';
                toDoOpen();
            } else {
                window.alert('Your ToDo could not be saved.');
            }
        })
        .catch((error) => {
            console.error(error);
        })
    }

    const fetchAllToDos = async () => {
        try {
            const response = await axios.get('http://localhost:8000/login/dashboard', {
                headers: {
                    Authorization: 'Bearer ' + JWTauth,
                }
            });

            console.log(response);
            
            const toDoList = response.data.data;

            setAllToDo(toDoList);
        } catch (error) {
            console.error('Error fetching data: ', error);
        }
    }

    const toLoginFN = async () => {
        nav('/');
    }

    if (!JWTauth) {
        return (
            <div>
                <img src='https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Fee%2F2a%2Fa0%2Fee2aa0bb8e886ead9e162dd5f3cfa5b7.jpg&f=1&nofb=1&ipt=36c5ab15a3f37a228bd97ded2090f021e1fbaa109323d45dfed4f25c77e4d7ed&ipo=images'></img>

                <br />

                <p>...but just because you're not logged in! You can change that easily...</p>

                <Button variant='danger' onClick={toLoginFN}>Login</Button>
            </div>
        )
    } else {

        return (
            <div>
                <h1>To-Do List</h1>

                <br />
                <hr />
                <br />

                <Button variant='success' onClick={toDoOpen}>Add a new To-Do!</Button>
                <br />
                {
                    addNewOpen ? 
                        <>
                            <br />
                            <form>
                                <label htmlFor='description'>New To-Do: </label>
                                <input id='description' name='description' type='text' placeholder='New To-Do'></input>
                                <Button variant='success' type='submit' onClick={newToDo}>Submit</Button>
                            </form>
                            <br />
                            
                        </>
                    : null
                }

                <hr />
                
                <ul id='all-todos'>
                    {allToDo.map((todo) => {
                        return (<li key={todo._id} id={todo._id}><ToDoViewer id={todo._id} description={todo.description} fetchAllToDos={fetchAllToDos} setAllToDo={setAllToDo} /></li>)
                    })}
                </ul>

                <br />
                <hr />
                <br />

                <LogoutBtn />
                
            </div>
        );
    }
}