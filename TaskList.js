import React from "react";
import axios from "axios";

const TaskList = ({ tasks, refreshTasks }) => {
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    refreshTasks();
  };

  const toggleComplete = async (task) => {
    await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
      completed: !task.completed,
    });
    refreshTasks();
  };

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task._id}
          style={{
            marginBottom: "10px",
            padding: "10px",
            backgroundColor: "#f4f4f4",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            onClick={() => toggleComplete(task)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {task.title}
          </span>
          <button onClick={() => handleDelete(task._id)}>❌</button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
