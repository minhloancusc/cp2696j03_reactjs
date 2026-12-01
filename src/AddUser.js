import { useState } from "react";
import {useNavigate} from "react-router-dom";

export function AddUser() {
  const [name, setName] = useState("");
  const [pic, setPic] = useState("");
  const [bio, setBio] = useState("");
  const navigate = useNavigate();
  const addUser = () => {
    const newUser = { name, pic, bio };
    console.log(newUser);
    fetch(`https://68365c23664e72d28e408c5d.mockapi.io/users`, {
      method: "POST",
      body: JSON.stringify(newUser),
      headers: {
        "Content-Type": "application/json",
      },
    }).then(() => navigate("/users"));
  };
  return (
    <div className="add-user-form">
      <input
        onChange={(event) => setName(event.target.value)}
        type="text"
        placeholder="Name"
      />
      <input
        onChange={(event) => setPic(event.target.value)}
        type="text"
        placeholder="Profile Pic Url"
      />
      <input
        onChange={(event) => setBio(event.target.value)}
        type="text"
        placeholder="Bio"
      />
      <button onClick={addUser}>Add user</button>
    </div>
  );
}
