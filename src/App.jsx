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

import { useState } from "react";


export default function App() {

  const [tasks, setTasks] = useState([
    { id: 1, title: "Do washes", completed: true }
  ]);

  const [title, setTitle] = useState('');
  const [completed, setcompleted] = useState(false);
  // const [done, setDone] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title,
      completed: completed
    }

    setTasks([...tasks, newTask]);

    console.log(tasks);
    setTitle('');
    setcompleted(false);
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task)=> task.id !== id);
    setTasks(updatedTasks);
  };

  const handleUpdate = (id, d) => {
    const updatedTasks = tasks.map((task)=>{
      if (task.id === id){
        return {...task, completed: d}
      }
      return task;
    });

    setTasks(updatedTasks);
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