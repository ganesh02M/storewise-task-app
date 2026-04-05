import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { addTask, deleteTask, updateStatus, editTask, cloneTask } from "../reducers/index";

const Board = () => {

const tasks = useSelector(state => state.tasks?.tasks || []);
  const dispatch = useDispatch();

  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    stored.forEach(task => dispatch(addTask(task)));
  }, [dispatch]);


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const createTask = () => {
    const newTask = {
      id: Date.now(),
      title: `Task #${tasks.length + 1}`,
      status: "todo"
    };

    dispatch(addTask(newTask));
  };

  
  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };


  const handleStatus = (id, status) => {
    dispatch(updateStatus(id, status));
  };

  
  const handleEdit = (id, title) => {
    dispatch(editTask(id, title));
  };

  
  const handleClone = () => {
    if (tasks.length === 0) return;

    const lastTask = tasks[tasks.length - 1];

    const newTask = {
      ...lastTask,
      id: Date.now()
    };

    dispatch(cloneTask(newTask));
  };

  return (
    <div className="container">

      <h2>Tasks ({tasks.length})</h2>

      <button onClick={handleClone}>Clone Task</button>
      <button onClick={createTask}>Create Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Task 
              task={task}
              deleteTask={handleDelete}
              updateStatus={handleStatus}
              editTask={handleEdit}
            />
          </li>
        ))}
      </ul>

    </div>
  );
};

export default Board;