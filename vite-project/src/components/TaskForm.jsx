import React from 'react'
import { useState } from 'react'

const TaskForm = ({addTask}) => {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('High');
    const [category, setCategory] = useState('General');

    const handlesubmit = (e) => {
        e.preventDefault();
        addTask({text:task, priority, category, completed: false});

        setTask('');
        setPriority('High');
        setCategory('General');
    }

  return (
    <form onSubmit={handlesubmit}  className='task-form'>
        
        <div id='inp'>
            <input
             type="text"
             placeholder='Enter a task '
             value={task}
             onChange={(e)=>setTask(e.target.value)}
             />

            <span>
                <button type="submit">Add Task</button>
            </span>
        </div>

        <div id='btns'>
            <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
            </select>
            
        </div>
        {/* <h1>{task} {priority} {category}</h1>*/}

    </form>
  )
}

export default TaskForm