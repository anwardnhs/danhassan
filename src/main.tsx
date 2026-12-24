import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./corporate.css";

const SaeSite = lazy(() => import("./sae/SaeSite"));
const RimSite = lazy(() => import("./rim/RimSite"));
const isRimSite = /^\/rim(?:\/|$)/.test(window.location.pathname);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {(window.location.pathname === "/sae" || window.location.pathname.startsWith("/sae/")) ? (
      <Suspense fallback={<div role="status">Loading South Atlantic Energy…</div>}><SaeSite /></Suspense>
    ) : isRimSite ? (
      <Suspense
        fallback={
          <div role="status" style={{ padding: 40 }}>
            Loading RIM Holdings…
          </div>
        }
      >
        <RimSite />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
