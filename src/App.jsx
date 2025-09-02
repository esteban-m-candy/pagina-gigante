import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <div className="app">
      {/* Fondo de la ceiba */}
      <div className={`background ${loaded ? "zoom" : ""}`}></div>

      {/* Capa oscura */}
      <div className="overlay"></div>

      {/* Hojas cayendo */}
      <div className="leaves">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="leaf" style={{ left: `${Math.random() * 100}%`, animationDuration: `${4 + Math.random() * 4}s`, width: `${10 + Math.random() * 20}px`, height: `${10 + Math.random() * 20}px` }}></div>
        ))}
      </div>

      {/* Contenido */}
      <div className={`content ${loaded ? "fade-in" : ""}`}>
        <h1 className="animated-text">Bienvenido a Gigante</h1>
        <p className="animated-text">Descubre lo que pasa en nuestro pueblo</p>
        <button>Entrar al menú</button>
      </div>
    </div>
  );
}

export default App;