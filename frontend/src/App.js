import { motion } from "framer-motion";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const login = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    setMensaje(response.ok ? "Login correcto" : data.error);
  };

  return (
    <div className="container mt-5">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-4">
        <h3 className="text-center">Login</h3>
        <form onSubmit={login}>
          <input className="form-control mb-3" placeholder="Usuario" onChange={e => setUsername(e.target.value)} />
          <input type="password" className="form-control mb-3" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
          <button className="btn btn-primary w-100">Entrar</button>
        </form>
        <p className="text-center mt-3">{mensaje}</p>
      </motion.div>
    </div>
  );
}

export default App;

