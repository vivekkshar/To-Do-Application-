import { useState } from "react";
import "../Addtask.css";
import { useNavigate } from "react-router-dom";

const Addtask = () => {
  const [taskdata, settaskdata] = useState({ title: "", description: "" });
  const navigate = useNavigate();

  const handleaddtask = async () => {
    try {
      const response = await fetch("http://localhost:3000/add-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskdata)
      });
      const result = await response.json(); // corrected from .JSON() to .json()

      if (result) {
        console.log("new task added");
        settaskdata({ title: "", description: "" });
        navigate("/");
      } else {
        console.log("error");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="task-form">
      <h1>Add New Task</h1>
      <label htmlFor="task-title">Title</label>
      <input
        value={taskdata.title}
        onChange={(e) => settaskdata({ ...taskdata, title: e.target.value })}
        type="text"
        id="task-title"
        placeholder="Enter Task Title"
      />
      <label htmlFor="task-desc">Description</label>
      <textarea
        value={taskdata.description}
        onChange={(e) =>
          settaskdata({ ...taskdata, description: e.target.value })
        }
        id="task-desc"
        placeholder="Enter Task Description"
      ></textarea>
      <button onClick={handleaddtask}>Add Task</button>
    </div>
  );
};

export default Addtask;
