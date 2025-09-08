import React from "react";
import { Todo } from "../model";

import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { MdOutlineDone } from "react-icons/md";

interface Props {
    todo:Todo,
    todos: Todo[],
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}
const SingleTodo:React.FC<Props> = ({todo,todos,setTodos}) => {
    const handle_done = (id:number) => {
        setTodos(todos.map((todo) => todo.id === id ? {...todo,isDone: !todo.isDone} : todo))
    }
    const handle_delete = (id:number) => {
        setTodos(todos.filter((todo) => todo.id !== id))   
    }
    const handle_edit = (id:number) => {
        setTodos(todos.map((todo) => todo.id === id ? {...todo,isDone: !todo.isDone} : todo))
    }
    return <form className="todo_single">
        {todo.isDone ? 
        (<s className="todo_title">{todo.title}</s>)
         : 
         (<span className="todo_title">{todo.title}</span>)}
        
        <span className="icon"><CiEdit /></span>    
        <span className="icon" onClick={() => handle_delete(todo.id)}><MdDeleteOutline /></span>    
        <span className="icon" onClick={() => handle_done(todo.id)}><MdOutlineDone /></span>    
    </form>;
};

export default SingleTodo;