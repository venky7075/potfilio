import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todo() {
    let [todos, setTodos] = useState([{ task: "sample task", id: uuidv4(), isdone: false }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        if (newTodo.trim() === "") return;

        setTodos((pretodos) => [
            ...pretodos,
            { task: newTodo, id: uuidv4(), isdone: false }
        ]);
        setNewTodo("");
    }

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        setTodos((pretodos) => pretodos.filter(todo => todo.id !== id));
    }

    function mark(id) {
        setTodos((pretodos) =>
            pretodos.map((todo) =>
                todo.id === id ? { ...todo, isdone: true } : todo
            )
        );
    }

    return (
        <>
            <h4>Todo List</h4>

            <input
                placeholder='add a task'
                value={newTodo}
                onChange={updateTodoValue}
            />
            <button onClick={addNewTask}>Add</button>

            <br /><br />
            <p>Tasks to do:</p>
            <hr />

            <ul>
                {todos.map(todo => (
                    <li 
                        key={todo.id} 
                        style={{ textDecoration: todo.isdone ? "line-through" : "none" }}
                    >
                        <span>{todo.task}</span> &nbsp;
                        <button onClick={() => deleteTodo(todo.id)}>
                            delete
                        </button>
                        {!todo.isdone && (
                            <button onClick={() => mark(todo.id)}>
                                Mark as Done
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </>
    );
}
