import React from 'react';
import ReactDOM from 'react-dom/client';
import './assets/css/style.css'; // Import our new stylesheet
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);