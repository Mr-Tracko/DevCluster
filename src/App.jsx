import { useState } from 'react'
import './App.css'
import CommunityPage from './components/community';
import Webdevpage from './components/communities/webdev';
import Appdevpage from './components/communities/appdev';
import Mlaipage from './components/communities/mlai';
import Blockchainpage from './components/communities/blockchain';
import Dsa from './components/communities/dsa';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<CommunityPage/>} />
          <Route path="/webdev" element={<Webdevpage />} />
          <Route path="/appdev" element={<Appdevpage />} />
          <Route path="/mlai" element={<Mlaipage />} />
          <Route path="/blockchain" element={<Blockchainpage />} />
          <Route path="/dsa" element={<Dsa />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
