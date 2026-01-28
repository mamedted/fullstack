import { useState } from "react";
const URL = import.meta.env.VITE_URL;
import { sendText } from "../utils/helper";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  async function handleSign() {
    let url = URL + "/api/signup";
    let data = JSON.stringify({ firstname, lastname, email, password });

    let res = await sendText(url, data);
    if (res.success) {
      alert("SUCCESS");
      nav("/");
    } else {
      alert("Something went wrong");
    }
  }

  return (
    <>
      <h1>SIGNUP PAGE</h1>

      <div className="flex flex-col ">
        <input
          type="text"
          onChange={(e) => setFirstname(e.target.value)}
          value={firstname}
          name=""
          id=""
        />

        <input
          type="text"
          onChange={(e) => setLastname(e.target.value)}
          value={lastname}
          name=""
          id=""
        />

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
        <button onClick={handleSign}>SIGN UP</button>
      </div>
    </>
  );
}
