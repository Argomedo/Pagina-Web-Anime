import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AnimeDetail from './pages/AnimeDetail';
import TopCharacters from './pages/TopCharacters';
import CharacterDetail from './pages/CharacterDetail';
import Seasonal from './pages/Seasonal';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/top-characters" element={<TopCharacters />} />
          <Route path="/seasonal" element={<Seasonal />} />
          <Route path="/anime/:id" element={<AnimeDetail />} />
          <Route path="/character/:id" element={<CharacterDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
