import './ToDoItem.css';

function ToDoItem({ task, completed, onToggle, onDelete}) {
    return (
        <li className={`todo-item ${completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={completed}
                onChange={onToggle}
            />
            <span className='text'>{task}</span>
            <button className="delete-btn" onClick={onDelete}>
                Delete
            </button>
        </li>
    );
}

export default ToDoItem;