// todo app:
{/*
  functionality:
  create task
  update task [complete or incomplete]
  delete task
  Read tasks

  task structure: array of objs
  tasks = [
  {id: int, title: string, completed: boolean},
  ]
  */}
"use strict"
import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000/tasks";

export default function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [completed, setcompleted] = useState(false);

  useEffect(()=>{
    const fetchTasks = async () =>{
      try{
        const res = await fetch(API_URL);
        const data = await res.json();
        setTasks(data);
      } catch (err){
        console.error("Failed to fetch tasks:", err);
      }
    };
    fetchTasks();
  }, [])


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try{
      const res = await fetch(API_URL,{
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({title: title.trim(), completed})
      });

      if (!res.ok) throw new Error("Failed to create task");

      const createdTask = await res.json();
      setTasks([...tasks, createdTask]);
      setTitle("");
      setcompleted(false);
      // console.log(tasks);
    }catch (err){
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try{
      const res = await fetch(`${API_URL}/${id}`,{
        method:"DELETE",
      });
      
      if (!res.ok) throw new Error("Failed to fetch");

      const remainingTasks = tasks.filter((task)=> task.id !== id);
      setTasks(remainingTasks);
    }catch (err){
      console.error(err)
    }
  };

  const handleUpdate = async (id, d) => {
   try{
    const res = await fetch(`${API_URL}/${id}`,{
      method: "PUT",
      headers: {"Content-type" : "application/json"},
      body: JSON.stringify({completed: d})
    });

    if (!res.ok) throw new Error("Failed to fetch");

    const updatedTasks = tasks.map((task)=>
      task.id === id? {...task, completed: d}: task
    );
    setTasks(updatedTasks);
   } catch(err){
    console.error(err)
   }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Hello there</h1>

      <form onSubmit={handleSubmit}>
        <input type="text" value={title} placeholder="Write your task" onChange={(e) => setTitle(e.target.value)} />
        <br />
        <input type="radio" id="completed-true" name="completed" checked={completed === true} value="true" onChange={() => setcompleted(true)} />
        <label htmlFor="completed-true">True</label>
        <input type="radio" id="completed-false" name="completed" checked={completed === false} value="false" onChange={() => setcompleted(false)} />
        <label htmlFor="completed-false">False</label>
        <br />
        <button type="submit">Add Task</button>

      </form>

      <table style={{ background: 'white', border: '1px solid #000', color: 'black' }}>
        <caption>Tasks</caption>
        <thead>
          <tr>
            <th>Task</th>
            <th>Completed</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.completed ? "True" : "False"}</td>
              <td>
                <button style={{ marginRight: '10px' }} type="button" onClick={() => handleDelete(task.id)}>Delete</button>
                <button type="button" style={{ marginRight: '10px' }} onClick={() => handleUpdate(task.id, true)}>Done</button>
                <button type="button" style={{ marginRight: '10px' }} onClick={() => handleUpdate(task.id, false)}>Not Done</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

  )
}