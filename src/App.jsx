import React from 'react';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import './App.css';

function App() {
  console.log('App wrapper rendered (should not re-render on context changes)');

  return (
    <div className="app-container">
      <Navbar />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
