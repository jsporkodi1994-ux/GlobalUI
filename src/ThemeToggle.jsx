import React from 'react';
import { useTheme } from './ThemeContext';

function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <div style={{ marginBottom: '1rem' }}>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default ThemeToggle;