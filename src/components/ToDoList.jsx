import "./ToDoList.css";
import ToDoItem from "./ToDoItem";
import ToDoForm from "./ToDoForm";
import { useTodos } from "../hooks/useTodos";

function ToDoList() {
    const { todos, isLoading, error, addTodo, deleteTodo, toggleTodo } = useTodos();

    if (isLoading) {
        return <p style={{color: "black"}}>Loading...</p>;
    }
    if (error) {
        return <p style={{color: "red"}}>Error: {error}</p>;
    }

    return (
        <div className="todo-list">
            <ToDoForm addTask={addTodo} />
            <ul сlassName="list">
                {todos.map((todo) => (
                    <ToDoItem
                        key={todo.id}
                        task={todo.todo}
                        completed={todo.completed}
                        onToggle={() => toggleTodo(todo.id)}
                        onDelete={() => deleteTodo(todo.id)}
                    />
                ))}
            </ul>
        </div>
    );
}

export default ToDoList;