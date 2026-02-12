import { useEffect, useState } from "react";
import { request } from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const load = async () => {
    try {
      const data = await request("/tasks", "GET");
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const addTask = async e => {
    e.preventDefault();
    await request("/tasks", "POST", {
      title: e.target.title.value
    });
    e.target.reset();
    load();
  };

  const del = async id => {
    await request(`/tasks/${id}`, "DELETE");
    load();
  };

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
  };

  return (
    <>
      <h2>Dashboard</h2>
      <button onClick={logout}>Logout</button>
      {error && <p style={{color:"red"}}>{error}</p>}

      <form onSubmit={addTask}>
        <input name="title" placeholder="New task" />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            {t.title}
            <button onClick={() => del(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
}
