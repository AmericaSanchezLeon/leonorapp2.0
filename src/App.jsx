import { useState } from 'react';
import BottomBar from './components/BottomBar.jsx';
import TopBar from './components/TopBar.jsx';
import Main from './components/Main.jsx';

import './App.css';

function App() {

  return (
    <>
      <TopBar />
      <Main />
      <BottomBar />
    </>
  );
}

export default App;