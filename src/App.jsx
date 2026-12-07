import { useState, useEffect  } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');

    return savedTasks ? JSON.parse(savedTasks) : [
      { id: 1, text: 'Learn React', completed: false },
      { id: 2, text: 'Practice JavaScript', completed: false },
      { id: 3, text: 'Build a website', completed: true }
    ];
  });
  
  useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);
  
    const [filter, setFilter] = useState('all');
  
  function toggleTask(id) {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}
  
  function addTask(taskText) {
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  setTasks((prevTasks) => [...prevTasks, newTask]);
}
  
  function deleteTask(id) {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
}
  
  function editTask(id, newText) {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, text: newText }
        : task
    )
  );
}
  
  const filteredTasks = tasks.filter((task) => {
  if (filter === 'completed') {
    return task.completed;
  }

  if (filter === 'pending') {
    return !task.completed;
  }

  return true;
});
  
  return (
    <div className="app-container">
      <Sidebar />

      <main>
        <Header />
        <TaskStats tasks={tasks} />
        <TaskForm onAddTask={addTask} />
        
        <div className="task-filters">
  <button
    className={filter === 'all' ? 'active' : ''}
    onClick={() => setFilter('all')}
  >
    All
  </button>

  <button
    className={filter === 'pending' ? 'active' : ''}
    onClick={() => setFilter('pending')}
  >
    Pending
  </button>

  <button
    className={filter === 'completed' ? 'active' : ''}
    onClick={() => setFilter('completed')}
  >
    Completed
  </button>
</div>
        
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </main>
    </div>
  );
}

export default App;