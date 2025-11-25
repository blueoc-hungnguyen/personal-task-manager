// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { ThemeProvider } from "./context/ThemeContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);
