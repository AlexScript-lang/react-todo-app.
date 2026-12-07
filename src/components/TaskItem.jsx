function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span className={task.completed ? 'completed' : ''}>
        {task.text}
      </span>

      <div className="task-actions">
        <button onClick={() => {
           const newText = prompt('Edit your task:', task.text);

           if (newText !== null && newText.trim() !== '') {
           onEdit(task.id, newText.trim());
            }
            }}>
            Edit
        </button>
        
        <button
           onClick={() => {
           const confirmDelete = window.confirm(
           'Are you sure you want to delete this task?'
        );

          if (confirmDelete) {
           onDelete(task.id);
          }
          }}
       >
          Delete
      </button>
      </div>
    </div>
  );
}

export default TaskItem;