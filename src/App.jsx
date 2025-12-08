import { Routes, Route } from 'react-router-dom';
import BottomBar from './components/BottomBar.jsx';
import Main from './components/pages/Main.jsx';
import TemplateRoom from './components/pages/TemplateRoom.jsx';
import Lobby from './components/pages/Lobby.jsx';
import Template1 from './components/pages/Template1.jsx';
import Template2 from './components/pages/Template2.jsx';
import Template3 from './components/pages/Template3.jsx';
import Template4 from './components/pages/Template4.jsx';
import Template5 from './components/pages/Template5.jsx';
import Template6 from './components/pages/Template6.jsx';
import Template7 from './components/pages/Template7.jsx';
import './App.css';

export default function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/template-room" element={<TemplateRoom />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/template1" element={<Template1 />} />
        <Route path="/template2" element={<Template2 />} />
        <Route path="/template3" element={<Template3 />} />
        <Route path="/template4" element={<Template4 />} />
        <Route path="/template5" element={<Template5 />} />
        <Route path="/template6" element={<Template6 />} />
        <Route path="/template7" element={<Template7 />} />
      </Routes>
      <BottomBar />
    </>
  );
}
