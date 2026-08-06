import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Login from "./components/Login";
import Register from "./components/Register";
import axios from "axios";
import "./style.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState('');
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  const authHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  const fetchTasks = () => {
    return axios
      .get("http://localhost:5000/tasks", {
        headers: authHeaders(),
      })
      .then((res) => setTasks(res.data))
      .catch((error) => {
        const status = error?.response?.status;

        if (status === 401) {
          localStorage.removeItem("token");
          setLoggedIn(false);
          return;
        }

        console.error("Fetch tasks error:", error);
      });
  };

  // Fetch
  useEffect(() => {
    if (loggedIn) {
      fetchTasks();
    }
  }, [loggedIn]);

  //  Add Task
  const addTask = (task) => {
    return axios
      .post("http://localhost:5000/tasks", task, {
        headers: authHeaders(),
      })
      .then((res) => {
        setTasks((prevTasks) => [...prevTasks, res.data]);
        return fetchTasks();
      })
      .catch((error) => {
        const status = error?.response?.status;

        if (status === 401) {
          localStorage.removeItem("token");
          setLoggedIn(false);
          return;
        }

        const serverMessage = error?.response?.data?.error || error.message || "Failed to create task";
        alert(serverMessage);
        console.error("Create task error:", error);
      });
  };

  //  Update Task
  const updateTask = (updatedTask, index) => {
    return axios
      .put(`http://localhost:5000/tasks/${tasks[index]._id}`, updatedTask, {
        headers: authHeaders(),
      })
      .then((res) => {
        const newTasks = [...tasks];
        newTasks[index] = res.data;
        setTasks(newTasks);
        return fetchTasks();
      })
      .catch((error) => {
        const status = error?.response?.status;

        if (status === 401) {
          localStorage.removeItem("token");
          setLoggedIn(false);
          return;
        }

        const serverMessage = error?.response?.data?.error || error.message || "Failed to update task";
        alert(serverMessage);
        console.error("Update task error:", error);
      });
  };

  // Delete Task
  const deleteTask = (index) => {
    return axios
      .delete(`http://localhost:5000/tasks/${tasks[index]._id}`, {
        headers: authHeaders(),
      })
      .then(() => {
        setTasks(tasks.filter((_, i) => i !== index));
        return fetchTasks();
      })
      .catch((error) => {
        const status = error?.response?.status;

        if (status === 401) {
          localStorage.removeItem("token");
          setLoggedIn(false);
          return;
        }

        const serverMessage = error?.response?.data?.error || error.message || "Failed to delete task";
        alert(serverMessage);
        console.error("Delete task error:", error);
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
        {loggedIn && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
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
          <div className="search-container">
            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <TaskList
            tasks={tasks.filter((t) =>
              t.text.toLowerCase().includes(query.toLowerCase())
            )}
            updateTask={updateTask}
            deleteTask={deleteTask}
          />
        </>
      )}
    </div>
  );
};

export default App;
