
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [disease, setDisease] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/patients")
      .then(res => setPatients(res.data));
  }, []);

  const addPatient = () => {
    axios.post("http://localhost:8080/patients", { name, email, disease })
      .then(res => {
        setPatients([...patients, res.data]);
      });
  };

  return (
    <div>
      <h2>Medicare - Patient Management</h2>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Disease" onChange={e => setDisease(e.target.value)} />
      <button onClick={addPatient}>Add Patient</button>

      <ul>
        {patients.map(p => (
          <li key={p.id}>{p.name} - {p.disease}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
