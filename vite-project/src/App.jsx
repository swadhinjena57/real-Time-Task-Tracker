import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Login from "./components/Login";
import Register from "./components/Register";
import axios from "axios";
import "./style.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  // Fetch
  useEffect(() => {
    if (loggedIn) {
      axios
        .get("http://localhost:5000/tasks", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        })
        .then((res) => setTasks(res.data));
    }
  }, [loggedIn]);

  //  Add Task
  const addTask = (task) => {
    axios
      .post("http://localhost:5000/tasks", task, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setTasks([...tasks, res.data]);
      });
  };

  //  Update Task
  const updateTask = (updatedTask, index) => {
    axios
      .put(`http://localhost:5000/tasks/${tasks[index]._id}`, updatedTask, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        const newTasks = [...tasks];
        newTasks[index] = res.data;
        setTasks(newTasks);
      });
  };

  // Delete Task
  const deleteTask = (index) => {
    axios
      .delete(`http://localhost:5000/tasks/${tasks[index]._id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then(() => {
        setTasks(tasks.filter((_, i) => i !== index));
      });
  };

  //  Logout
  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  };

  return (
    <div>
      <header>
        <h1>Real-time task tracker</h1>
        {loggedIn && <button onClick={logout}>Logout</button>}
      </header>

      {!loggedIn && !showRegister && <Login setLoggedIn={setLoggedIn} />}
      {!loggedIn && showRegister && (
        <Register setShowRegister={setShowRegister} />
      )}
      {!loggedIn && (
        <div className="auth-toggle">
          <button onClick={() => setShowRegister(!showRegister)}>
            {showRegister
              ? "Already have an account? Login"
              : "Don't have an account? Register"}
          </button>
        </div>
      )}

      {loggedIn && (
        <>
          <TaskForm addTask={addTask} />
          <TaskList
            tasks={tasks}
            updateTask={updateTask}
            deleteTask={deleteTask}
          />
        </>
      )}
    </div>
  );
};

export default App;
