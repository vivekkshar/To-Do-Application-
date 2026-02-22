import { useState, useEffect } from "react";
import "../Tasklist.css";
import { useNavigate } from 'react-router-dom';


import { Link } from "react-router-dom";

const Tasklist = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedtask , setselectedtask] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        let response = await fetch('http://localhost:3000/tasks',{
          credentials:'include'
        });
        const data = await response.json();
        console.log('API response:', data);
        if (data.success) {
          setTasks(data.results);
        } else {
          console.log("Failed to fetch tasks");
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchTasks();
  }, []);

  const deletetask = async (_id) => {
    try {
      let response = await fetch(`http://localhost:3000/delete/${_id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();

      if (data.success) {
        setTasks(tasks.filter(task => task._id !== _id));
        console.log("task deleted");
        
      } else {
        console.log("Error deleting task");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const selectall = (e) => {
  if (e.target.checked) {
    
    const allTaskIds = tasks.map(task => task._id);
    setselectedtask(allTaskIds);
  } else {
    setselectedtask([]);
  }
};

const selectone = (id) => {
  if(selectedtask.includes(id)){
    const items = selectedtask.filter((items) => items !== id)
    setselectedtask(items)

  }else{
    setselectedtask([id, ...selectedtask])
  }
}

const deletemultiple = async () =>{
  console.log(selectedtask);
  try {
      let response = await fetch(`http://localhost:3000/delete-multiple`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedtask)
      });
      const data = await response.json();

      if (data.success) {
        setTasks(prevTasks => prevTasks.filter(task => !selectedtask.includes(task._id)));
      
      setselectedtask([]);
        console.log("task deleted");
        
      } else {
        console.log("Error deleting task");
      }
    } catch (error) {
      console.log(error);
    }
}

  return (
    <main>
      <h1 >Task List</h1>
      <button onClick={deletemultiple} id="deletebtn" >Delete</button>
      <table>
        <thead>
          <tr>
            
            <th><input onChange={selectall}type="checkbox" /></th>
            <th>S.No</th>
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
            
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr key={task._id ?? index}>
              <td><input onChange={() => selectone(task._id)} checked={selectedtask.includes(task._id)} type="checkbox" /></td>
              <td>{index + 1}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <button onClick={() => deletetask(task._id)}>Delete</button>
                <Link id="updted" to={`/Update/${task._id}`}>Update</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};

export default Tasklist;
