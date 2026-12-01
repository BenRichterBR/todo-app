//import dependencies
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { useState } from 'react';

/**
 * Displays each ToDo together with edit and delete buttons;
 * The edit button uses state to toggle open or closed an input to edit its description and requests a rerender of available ToDos.
 * The delete button removes a ToDo from the database and requests a rerender of available ToDos.
 */
export default function ToDoViewer({ id, description, fetchAllToDos }) {

    const [editOpen, setEditOpen] = useState(false);

    const JWTauth = sessionStorage.getItem('authToken');

    const letEdit = () => {
        setEditOpen(current => !current);
    }
 
    const editToDo = async () => {
        event.preventDefault();

        const newDescription = document.getElementById('edit-description').value;

        axios.put(`http://localhost:8000/login/dashboard/update/?id=${id}`, 
            { description: newDescription },
            { headers: 
                { Authorization: 'Bearer ' + JWTauth,
                 'Content-Type': 'application/json' }
            }
        )
        .then((response) => {

            if (response.status === 200) {
                fetchAllToDos();
                document.getElementById('edit-description').value = '';
                letEdit()
            } else if (response.status === 415) {
                console.log(response);
                alert('Task description too long!');
            }
        })
        .catch((error) => {
            console.error(error);
        });

    }

    const deleteToDo = async () => {
        event.preventDefault();

        axios.delete(`http://localhost:8000/login/dashboard/delete/?id=${id}`,
            { headers:
                { Authorization: 'Bearer ' + JWTauth }
            }
        )
        .then((response) => {
            if (response.status === 200) {
                fetchAllToDos();
            } else {
                console.log(response);
            }
        })
        .catch((error) => {
            console.error(error);
        });
    }
    
    return (
        <>
            <p>{description}</p>
            <p>
                <Button variant='primary' onClick={letEdit}>Edit</Button>
                <span> </span>
                <Button variant='danger' onClick={deleteToDo}>Delete</Button>
            </p>
            {editOpen ? 
                <form>
                    <label htmlFor='edit-description'></label>
                    <input id='edit-description' title='edit-description' type='text' placeholder='edit me!'></input>
                    <Button variant='success' onClick={editToDo}>Submit</Button>
                </form>
                : null
            }
        </>
    );
}