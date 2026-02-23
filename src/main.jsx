import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// We don't import global CSS here because we included it in index.html

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)