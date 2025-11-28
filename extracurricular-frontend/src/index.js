import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Theme from './Theme';   // This now works perfectly

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Theme>
      <App />
    </Theme>
  </React.StrictMode>
);