import "./styles/index.css";
import { default as ReactDOMClient } from "react-dom/client";
import { default as React } from "react";
import { App } from "./App.jsx";
ReactDOMClient.createRoot(document.getElementById(`root`)).render(<App />);
