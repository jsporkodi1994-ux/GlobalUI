import React from 'react';
import { ThemeProvider } from './ThemeContext';
import ContentArea from './ContentArea';
import ThemeToggle from './ThemeToggle';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <ThemeToggle />
        <ContentArea />
      </div>
    </ThemeProvider>
  );
}

export default App;