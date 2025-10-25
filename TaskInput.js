import React, { useState } from "react";
import axios from "axios";

const TaskInput = ({ onTaskAdded }) => {
  const [title, setTitle] = useState("");

  const handleAddTask = async () => {
    if (!title.trim()) return;
    await axios.post("http://localhost:5000/api/tasks", { title });
    setTitle("");
    onTaskAdded();
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          padding: "8px",
          width: "70%",
          marginRight: "10px",
          borderRadius: "5px",
          border: "1px solid gray",
        }}
      />
      <button onClick={handleAddTask} style={{ padding: "8px 15px" }}>
        Add Task
      </button>
    </div>
  );
};

export default TaskInput;
