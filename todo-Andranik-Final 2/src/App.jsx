
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ToDo from './components/ToDo/ToDo';
import TaskCard from './components/TaskCard/TaskCard';
import EditTaskCard from './components/EditTaskCard/EditTaskCard';
import "./App.css"
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { fetchTasks, createTask, deleteTask, updateTask, } from './services/tasksRequest';

function App() {

  const [isToDoShow, setIsToDoShow] = useState(false);
  const [isTaskEdit, setIsTaskEdit] = useState(false);
  const [taskForEdit, setTaskForedit] = useState(null);
  const [info, setInfo] = useState([]);

  useEffect(() => {

    let loadTask = async () => {
      const data = await fetchTasks();
      console.log(data);

      setInfo(data)
    }

    loadTask();

  }, []);

  const toggleShowModal = () => {
    setIsToDoShow((prevState) => !prevState);
  }

  const toogleEditModal = () => {
    setIsTaskEdit((prevState) => !prevState)
  }


  const openEditTaskModal = (taskId) => {
    const task = info.find((taskItem) => taskId === taskItem.id);
    if (!task) {
      console.error("Task not found");
      return;
    }

    setIsTaskEdit(true);
    setTaskForedit(task);
  }

  const handleUpdateTask = async (taskInfo) => {
    const savedTask = await updateTask(taskInfo.id, taskInfo);

    if (savedTask) {

      setInfo((prevTasks) => prevTasks.map(task => task.id === taskInfo.id ?
        { ...task, ...savedTask } : task))
    }

    setIsTaskEdit(false)
  }

  const addTask = async (taskData) => {
    const newTask = await createTask(taskData);
    if (newTask) {
      setInfo(prevInfo => [...prevInfo, newTask]);
    }


    setIsToDoShow((prevState) => !prevState);

  }
 



  const onDelete = async (taskId) => {
    const success = await deleteTask(taskId);
    if (success) {
      setInfo(prevTask => prevTask.filter(item => item.id !== taskId));
    } else {
      alert("Չհաջողվեց ջնջել ");
    }
  };


  return (
    <div
      className='container'
    >
      <Header />
      <h1>Home</h1>

      <button
        className='showButton'
        onClick={toggleShowModal}>
        {isToDoShow ? "Close" : "Add Task"}
      </button>

      <div className='cardsContainer'>
        {
          info && info.map((item) => {
            return (
              <TaskCard key={item.id} task={item} onEdit={openEditTaskModal} onDelete={onDelete} />
            );
          })
        }

      </div>

      {
        isToDoShow && <ToDo
          handleShowInfo={toggleShowModal}
          handleAddTask={addTask}
        />
      }
      {
        isTaskEdit && taskForEdit &&
        <EditTaskCard
          task={taskForEdit}
          handleShowInfo={toogleEditModal}
          onSave={handleUpdateTask}
        />
      }
      <Footer />
    </div>
  )
}



export default App
