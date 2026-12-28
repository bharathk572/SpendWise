import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App";

// Start a sleeping backend while a signed-out visitor fills in the form.
// Run once per page load, outside React effects. No polling or credentials.
const apiUrl = import.meta.env.VITE_API_URL;
if (apiUrl && !localStorage.getItem("token")) {
    void fetch(apiUrl.replace(/\/$/, "") + "/ready", {
        credentials: "omit",
        cache: "no-store",
    }).catch(() => {
        // The actual sign-in request handles connectivity errors.
    });
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <>
            <Toaster position="top-right" />
            <App />
        </>
    </StrictMode>
);