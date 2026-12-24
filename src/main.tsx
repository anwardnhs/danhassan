import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

const RimSite = lazy(() => import("./rim/RimSite"));
const SaeSite = lazy(() => import("./sae/SaeSite"));
const isRimSite = /^\/rim(?:\/|$)/.test(window.location.pathname);
const isSaeSite = /^\/sae(?:\/|$)/.test(window.location.pathname);

const root = createRoot(document.getElementById("root")!);

Promise.all([import("./index.css"), import("./corporate.css")]).then(() => {
    root.render(
      <StrictMode>
        {isSaeSite ? (
          <Suspense fallback={<div role="status">Loading South Atlantic Energy…</div>}>
            <SaeSite />
          </Suspense>
        ) : isRimSite ? (
          <Suspense fallback={<div role="status" style={{ padding: 40 }}>Loading RIM Holdings…</div>}>
            <RimSite />
          </Suspense>
        ) : (
          <App />
        )}
      </StrictMode>,
    );
});
