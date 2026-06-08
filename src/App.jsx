import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./css/App.css";
import MovieCard from "./components/MovieCard";
import HomeP from "./pages/HomeP";
import { Route, Routes } from "react-router-dom";
import Favrouites from "./pages/Favrouites";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./context/MovieContext";

function App() {
  const [count, setCount] = useState(0);

  return (
    <MovieProvider>
      <div>
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomeP />} />
            <Route path="favs" element={<Favrouites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  );
}

export default App;
