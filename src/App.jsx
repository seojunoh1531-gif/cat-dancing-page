import { useState } from "react";
import DancingCat from "./DancingCat.jsx";
import "./App.css";

const SPEEDS = [
  { label: "느긋하게 🐌", value: 1.6 },
  { label: "신나게 🎵", value: 0.9 },
  { label: "광란의 댄스 🔥", value: 0.45 },
];

export default function App() {
  const [dancing, setDancing] = useState(true);
  const [speed, setSpeed] = useState(0.9);

  return (
    <div className="app">
      <header className="app__header">
        <h1>🐱 춤추는 고양이</h1>
        <p>버튼을 눌러 고양이를 춤추게 해보세요!</p>
      </header>

      <div className={`stage ${dancing ? "stage--on" : ""}`}>
        <div className="disco-lights" aria-hidden="true" />
        <DancingCat dancing={dancing} speed={speed} />
        <div className="floor" aria-hidden="true" />
      </div>

      <div className="controls">
        <button
          className="btn btn--primary"
          onClick={() => setDancing((d) => !d)}
        >
          {dancing ? "멈춰! ⏸" : "춤춰! ▶"}
        </button>

        <div className="speed-group">
          {SPEEDS.map((s) => (
            <button
              key={s.value}
              className={`btn ${speed === s.value ? "btn--active" : ""}`}
              onClick={() => setSpeed(s.value)}
              disabled={!dancing}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <footer className="app__footer">made with ❤️ · React + Vite</footer>
    </div>
  );
}
