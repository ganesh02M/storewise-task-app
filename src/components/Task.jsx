import { useState } from 'react';

const Task = ({ task, deleteTask, updateStatus, editTask }) => {

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  return (
    <div className="task-card">   {/* 🔥 YAHI MAIN CHANGE */}

      {/* 🔹 Edit Mode */}
      {isEditing ? (
        <>
          <input 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button onClick={() => {
            editTask(task.id, newTitle);
            setIsEditing(false);
          }}>
            Save
          </button>
        </>
      ) : (
        <h4>{task.title}</h4>
      )}

      {/* 🔥 Status with color */}
      <p className={`status-${task.status}`}>
        Status: {task.status}
      </p>

      <select 
        value={task.status}
        onChange={(e) => updateStatus(task.id, e.target.value)}
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      {/* 🔹 Buttons */}
      <button onClick={() => deleteTask(task.id)}>Delete</button>
      <button onClick={() => setIsEditing(true)}>Edit</button>

    </div>
  );
};

export default Task;
