import { useState } from 'react';

function TaskForm({ onAddTask }) {
    const [taskText, setTaskText] = useState('');
    
    function handleSubmit(e) {
  e.preventDefault();

  if (taskText.trim() === '') {
    return;
  }

  onAddTask(taskText.trim());
  setTaskText('');
}
    return (
        <form onSubmit={handleSubmit}>
          <input
             type="text"
             placeholder="What do you need to do?"
             value={taskText}
             onChange={(e) => setTaskText(e.target.value)}
          />
        </form>
    );
}

export default TaskForm;