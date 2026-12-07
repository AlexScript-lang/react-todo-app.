import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <div className="task-list">
      <h2>My Tasks</h2>
      
     {tasks.length === 0 ? (
  <p>No tasks to display.</p>
) : (
  tasks.map((task) => (
    <TaskItem
      key={task.id}
      task={task}
      onToggle={onToggle}
      onDelete={onDelete}
      onEdit={onEdit}
    />
  ))
)}
    </div>
  );
}

export default TaskList;