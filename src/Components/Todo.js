import React from 'react'
import './Todo.css'
import { useState, useRef, useEffect } from 'react'
import { IoMdDoneAll } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function Todo() {
    const [todo, setTodo] = useState('');
    const [todos, setTodos] = useState([]);
    const [editId, setEditId] = useState(0);
    const [popup, setPopup] = useState('');

    const inputRef = useRef('null');


    const addTodo = () => {
        if (todo.trim() === '') {
            return;
        }

        const isDuplicate = todos.some((item) => item.input.toLowerCase() === todo.toLowerCase())

        if (isDuplicate) {
            setPopup("This todo already exists!");
            setTodo('');

            setTimeout(() => {
                setPopup()
            }, 2000);
            return;
        }

        if (todo !== '') {
            setTodos([...todos, { input: todo, id: Date.now(), status: false }]);
            setTodo('');
        }

        if (editId) {
            const editTodo = todos.find((todo) => todo.id === editId)
            const updateTodo = todos.map((item) => item.id === editTodo.id
                ? (item = { id: item.id, input: todo })
                : (item = { id: item.id, input: item.input })
            );
            setTodos(updateTodo);
            setEditId(0);
            setTodo('');
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    useEffect(() => {
        inputRef.current.focus();
    })

    const onDelete = (id) => {
        setTodos(todos.filter((item) => item.id !== id))
    }

    const onComplete = (id) => {
        let complete = todos.map((item) => {
            if (item.id === id) {
                return ({ ...item, status: !item.status })
            }
            return item
        })
        setTodos(complete)
    }

    const onEdit = (id) => {
        const editTodo = todos.find((todo) => todo.id === id);
        setTodo(editTodo.input)
        setEditId(editTodo.id)
    }


    return (
        <div className='container'>
            <h2>TODO APP</h2>
            {popup && <div className='popup'>{popup}</div>}
            <form className='form-group' onSubmit={handleSubmit}>
                <input type='text' value={todo} ref={inputRef} placeholder='Enter your todo' className='form-control' onChange={(event) => setTodo(event.target.value)} />
                <button onClick={addTodo}>{editId ? 'EDIT' : 'ADD'}</button>
            </form>
            <div className='list'>
                <ul>{
                    todos.map((todo) => (
                        <li className='list-items'>
                            <div className='list-item-list' id={todo.status ? 'list-item' : ''}>{todo.input}</div>
                            <span>
                                <IoMdDoneAll
                                    className='list-item-icons'
                                    id='complete'
                                    title='Complete'
                                    onClick={() => onComplete(todo.id)}
                                />
                                <FaEdit
                                    className='list-item-icons'
                                    id='edit'
                                    title='Edit'
                                    onClick={() => onEdit(todo.id)}
                                />
                                <MdDelete
                                    className='list-item-icons'
                                    id='delete'
                                    title='Delete'
                                    onClick={() => onDelete(todo.id)}
                                />
                            </span>
                        </li>
                    )
                    )
                }
                </ul>



            </div>
        </div>
    )
}

export default Todo