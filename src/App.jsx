import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Favorite from "./Pages/Favorite";
import About from "./Pages/About";
import Anime from "./Pages/Anime";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/favorite" element={<Favorite/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/anime/:id" element={<Anime/>}/>
      </Routes>
    </Router>
  );
}

export default App;
