import TaskList from './components/TaskList.jsx';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import NewTaskForm from './components/NewTaskForm';


const kbaseURL = 'https://ada-task-list-api.onrender.com';

const getAllTasksAPI = () => {
  return axios.get(`${kbaseURL}/tasks`)
    .then(response => response.data);
};

// Patch req
const toggleTaskAPI = (id, isComplete) => {
  if (isComplete) {
    return axios.patch(
      `${kbaseURL}/tasks/${id}/mark_incomplete`,
      {}
    );
  } else {
    return axios.patch(
      `${kbaseURL}/tasks/${id}/mark_complete`,
      {}
    );
  }
};

// Create a Task
const createTaskAPI = ({ title, description = '' }) => {
  const requestData = { title, description };

  return axios.post(`${kbaseURL}/tasks`, requestData)
    .then(response => convertFromAPI(response.data.task));
};

// Delete req
const deleteTaskAPI = (id) => {
  return axios.delete(`${kbaseURL}/tasks/${id}`);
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

  // is complete - modified
  const handleTaskOnClick = (id) => {
    const selectedTask = taskData.find(task => task.id === id);

    if (!selectedTask) {
      return;
    }

    toggleTaskAPI(id, selectedTask.isComplete)
      .then(() => {
        setTaskData(taskData => taskData.map(task => {
          if (task.id === id) {
            return {
              ...task,
              isComplete: !selectedTask.isComplete
            };
          }
          return task;
        }));
      })
      .catch(error => {
        console.error(error);
      });
  };

  // New Task
  const handleNewTask = (data) => {
    createTaskAPI(data)
      .then(newTask => {
        setTaskData(taskData => [...taskData, newTask]);
      });
  };

  // Delete function
  const handleDeleteTask = (id) => {
    deleteTaskAPI(id)
      .then(() => {
        setTaskData(taskData => taskData.filter(task => task.id !== id));
      })
      .catch(error => {
        console.error(error);
      });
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
        <div>
          {<NewTaskForm onNewTask={handleNewTask} />}
          {<TaskList tasks={taskData} onClickTask={handleTaskOnClick} onDeleteTask={handleDeleteTask} />}
        </div>

      </main>
    </div>
  );
};

export default App;
