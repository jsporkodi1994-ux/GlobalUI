import React from 'react';
import { useTheme } from './ThemeContext';

function ContentArea() {
  const { theme } = useTheme();

  return (
    <div className={`content-area ${theme === 'dark' ? 'bg-dark' : 'bg-light'}`}>
      <h2>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'} is Active</h2>
      <p>This area adapts based on the current theme.</p>
    </div>
  );
}

export default ContentArea;