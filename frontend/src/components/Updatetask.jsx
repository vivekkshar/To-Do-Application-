import { useNavigate, useParams } from "react-router-dom";
import "../Updatetask.css";
import { useEffect, useState } from "react";


const Updatetask = () => {
 const [taskdata, setTaskdata] = useState({}); // Corrected variable name: setTaskdata const navigate = useNavigate();
 const { id } = useParams();
 const navigate = useNavigate();

 useEffect(() => {
 if (id) gettask(id);
 }, [id]);
  
 const gettask = async (id) => {
 try {
 const res = await fetch(`http://localhost:3000/task/${id}`, {
 method: "GET",
 headers: { "Content-Type": "application/json" },
 });
 const data = await res.json();
 if (data && data.data) {
 setTaskdata(data.data);
 } else if (data) {
 setTaskdata(data);
 }
 } catch (err) {
 console.error("Failed to fetch task", err);
 }
 };

 const Updatetasks = async () => {
 try {
 let task = await fetch(`http://localhost:3000/updatetask`, {
 method: "PUT",
 headers: {
 "content-type": "application/json",
 },
 body: JSON.stringify(taskdata),
 });
 task = await task.json();
 if (task.success) {
 navigate('/');
 alert("Task Updated Successfully");
 } else {
 alert("Failed to Update Task");
 }
 } catch (err) {
 console.error("Failed to update task", err);
 alert("Failed to Update Task");
 }
 };

 return (
 <div className="task-form">
 <h1>Update Task</h1>
 <label htmlFor="task-title">Title</label>
 <input value={taskdata.title || ""}
 onChange={(e) => {
 setTaskdata({ ...taskdata, title: e.target.value });
 }}
 type="text"
 id="task-title"
 placeholder="Enter Updated Title"
 />
 <label htmlFor="task-desc">Description</label>
 <textarea value={taskdata.description || ""}
 onChange={(e) =>
 setTaskdata({ ...taskdata, description: e.target.value })
 }
 id="task-desc"
 placeholder="Enter Updated Description"
 ></textarea>
 <button className="submit" onClick={Updatetasks}>
 Update Task </button>
 </div>
 );
};

export default Updatetask;
