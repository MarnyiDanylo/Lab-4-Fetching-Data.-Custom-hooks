# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Component Tree + Data Flow

App
|
+-- ToDoList  (uses useTodos Hook)
     |
     +-- ToDoForm
     |     ↑ addTask(newTask)     (child -> parent)
     |
     +-- ToDoItem
           |   props: task, completed, onToggle, onDelete
           |
           +-- [Checkbox] -> onToggle(id)     (toggle completion)
           +-- [Delete Button] ↑ onDelete(id) (child -> parent)

## Description

The App component serves as the root composition component of the application. It is responsible only for rendering the ToDoList component and does not store or manage any todo-related state or logic.

The ToDoList component is the central part of the application that utilizes the custom hook useTodos. Through this hook, it receives all necessary data and functions, including todos, isLoading, error, and the methods addTodo(), deleteTodo(), and toggleTodo(). It handles the display of loading and error messages and passes the received data and event handlers down to the ToDoForm and ToDoItem components.

The custom hook useTodos manages the todo state and handles all API interactions. It performs a GET /todos request to fetch the initial list of todos, a PUT /todos/:id request to toggle the completion status of a task, and a DELETE /todos/:id request to remove a todo. The hook maintains local state variables - todos, isLoading, and error and returns these values along with the action functions to be used inside ToDoList.

The ToDoForm component handles user input for adding new tasks. When the user submits the form, it passes the entered text upward through the addTask(task) callback, which adds the new todo item to the list.

The ToDoItem component represents a single todo item in the list. It receives its props - task, completed, onToggle, and onDelete - from the ToDoList component. It manages the display of the todo, allows toggling its completion status via a checkbox, and deleting it via a button. All user actions in ToDoItem are communicated upward through callbacks, ensuring the global todo state remains consistent.