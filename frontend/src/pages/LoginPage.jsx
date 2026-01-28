import { useState } from "react";
import { useNavigate } from "react-router-dom";
const URL = import.meta.env.VITE_URL;

export default function LoginPage() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    let url = URL + "/api/login";
    let data = JSON.stringify({ email, password });

    let res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: data,
      credentials: "include",
    });

    let dat = await res.json();
    console.log(dat);
    alert(dat.status);
  }

  return (
    <>
      <h1>LOGIN PAGE</h1>

      <div className="flex flex-col">
        <input
          type="text"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          name=""
          id=""
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="text"
          name=""
          id=""
        />
        <button onClick={handleLogin}>LOG IN</button>
        <button onClick={() => nav("/signup")}>SIGN UP</button>
      </div>
    </>
  );
}
