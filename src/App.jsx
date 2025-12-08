import { Routes, Route } from 'react-router-dom';
import BottomBar from './components/BottomBar.jsx';
import Main from './components/pages/Main.jsx';
import TemplateRoom from './components/pages/TemplateRoom.jsx';
import Lobby from './components/pages/Lobby.jsx';
import './App.css';

export default function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/template-room" element={<TemplateRoom />} />
        <Route path="/lobby" element={<Lobby />} />
      </Routes>
      <BottomBar />
    </>
  );
}
