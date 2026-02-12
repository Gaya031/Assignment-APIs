import { request } from "../api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const nav = useNavigate();
  const [error, setError] = useState("");

  const submit = async e => {
    e.preventDefault();
    setError("");

    try {
      const res = await request("/auth/login", "POST", {
        email: e.target.email.value,
        password: e.target.password.value
      });
      console.log(e.target.email.value);
      console.log(e.target.password.value);
      localStorage.setItem("token", res.token);
      nav("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      {error && <p style={{color:"red"}}>{error}</p>}
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />
      <button>Login</button>
    </form>
  );
}
