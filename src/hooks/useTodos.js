import {useEffect, useState} from "react";

export function useTodos() {
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTodos = async () => {
            setIsLoading(true);
            try {
                const res = await fetch("https://dummyjson.com/todos", {
                    method: "GET"
                });
                if (!res.ok) {
                    throw new Error("Failed to fetch todos");
                }
                const data = await res.json();
                setTodos(data.todos);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchTodos();
    }, []);

    const deleteTodo = async (id) => {
        try {
            await fetch(`https://dummyjson.com/todos/${id}`, {
                method: "DELETE"
            });
            setTodos(todos.filter(todo => todo.id !== id));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setIsLoading(false);
        }
    }

    const toggleTodo = async (id) => {
        const todo = todos.find((t) => t.id === id);
        if (!todo) return;

        try {
            const updated = {...todo, completed: !todo.completed};
            await fetch(`https://dummyjson.com/todos/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    completed: updated.completed
                })
            });
            setTodos(todos.map(t => t.id === id ? updated : t));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setIsLoading(false);
        }
    }

    const addTodo = (task) => {
        const newTodo = {
            id: Date.now(),
            todo: task,
            completed: false,
        };
        setTodos([newTodo, ...todos]);
    };

    return {todos, isLoading, error, deleteTodo, toggleTodo, addTodo};
}