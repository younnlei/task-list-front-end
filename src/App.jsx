import TaskList from './components/TaskList.jsx';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

const kbaseURL = 'https://ada-task-list-api.onrender.com';

const getAllTasksAPI = () => {
  return axios.get(`${kbaseURL}/tasks`)
    .then(response => response.data);
};

const convertFromAPI = apiTask => {
  const newTask = {
    ...apiTask,
    isComplete: apiTask.is_complete,
    goalId: apiTask.goal_id ? apiTask.goal_id : null,
  };

  delete newTask.is_complete;
  delete newTask.goal_id;
  return newTask;
};

const App = () => {
  const [taskData, setTaskData] = useState([]);

  const getAllTasks = () => {
    return getAllTasksAPI()
      .then(tasks => {
        const convertedTasks = tasks.map(convertFromAPI);
        setTaskData(convertedTasks);
      });
  };

  // is complete
  const handleTaskOnClick = (id) => {
    setTaskData(taskData => taskData.map(task => {
      if (task.id === id) {
        return { ...task, isComplete: !task.isComplete };
      }
      return task;
    }));
  };

  // Delete function
  const handleDeleteTask = (id) => {
    setTaskData(taskData => taskData.filter(task => task.id !== id));
  };

  useEffect(() => {
    getAllTasks();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>{<TaskList tasks={taskData} onClickTask={handleTaskOnClick} onDeleteTask={handleDeleteTask}/>}</div>
      </main>
    </div>
  );
};

export default App;
