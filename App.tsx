
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import TheProblem from './pages/TheProblem';
import Impacts from './pages/Impacts';
import WhatIsBeingDone from './pages/WhatIsBeingDone';
import TakeAction from './pages/TakeAction';
import Sources from './pages/Sources';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/problem" element={<TheProblem />} />
            <Route path="/impacts" element={<Impacts />} />
            <Route path="/solutions" element={<WhatIsBeingDone />} />
            <Route path="/action" element={<TakeAction />} />
            <Route path="/sources" element={<Sources />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
