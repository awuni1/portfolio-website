import React from "react";
import ReactDOM from "react-dom/client";
import { gsap } from "gsap";
import App from "./App.jsx";
import Cursor from "./components/ui/Cursor.jsx";
import WhatsAppButton from "./components/ui/WhatsAppButton.jsx";
import { prefersReducedMotion } from "./lib/motion";
import "./index.css";

// Respect the OS "reduce motion" setting: GSAP animations finish almost instantly.
if (prefersReducedMotion) gsap.globalTimeline.timeScale(40);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <Cursor />
    <App />
    <WhatsAppButton />
  </React.StrictMode>
);
