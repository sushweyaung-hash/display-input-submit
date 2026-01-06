import { useState } from "react";
import { Link } from "react-router-dom";

const genders = ["Male", "Female", "Others"];
const hobbiesList = ["Music", "Movies", "Plastic Model"];
const roles = ["General Staff", "Developer", "System Analyst"];

export default function Register() {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState("");

  function toggleHobby(value) {
    setHobbies((prev) =>
      prev.includes(value)
        ? prev.filter((h) => h !== value)
        : [...prev, value]
    );
  }

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} /><br />
      <input placeholder="Firstname" onChange={e => setFirstname(e.target.value)} /><br />
      <input placeholder="Lastname" onChange={e => setLastname(e.target.value)} /><br />

      <h4>Gender</h4>
      {genders.map(g => (
        <label key={g}>
          <input
            type="radio"
            name="gender"
            value={g}
            onChange={e => setGender(e.target.value)}
          /> {g}
        </label>
      ))}

      <h4>Hobbies</h4>
      {hobbiesList.map(h => (
        <label key={h}>
          <input
            type="checkbox"
            value={h}
            onChange={() => toggleHobby(h)}
          /> {h}
        </label>
      ))}

      <h4>Role</h4>
      <select onChange={e => setRole(e.target.value)}>
        <option value="">Select</option>
        {roles.map(r => <option key={r}>{r}</option>)}
      </select>

      <hr />
      <h3>Live Display</h3>
      <p>Username: {username}</p>
      <p>Firstname: {firstname}</p>
      <p>Lastname: {lastname}</p>
      <p>Gender: {gender}</p>
      <p>Hobbies: {hobbies.join(", ")}</p>
      <p>Role: {role}</p>

      <Link to="/submit">Go to Submit</Link>
    </div>
  );
}
