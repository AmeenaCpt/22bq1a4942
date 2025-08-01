import React from 'react';
import './style.css';
import logging from './logging';

function App() {
  const handleClick = () => {
    logging("BUTTON_CLICK: User clicked the main button.");
    alert("Button clicked!");
  };

  React.useEffect(() => {
    logging("PAGE_LOAD: App component loaded.");
  }, []);

  return (
    <div className="App">
      <h1>Hello, Frontend Test!</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default App;
