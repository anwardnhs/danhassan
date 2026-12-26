import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import SaeSite from "./sae/SaeSite";

const HarborSite = lazy(() => import("./harbor/HarborSite"));
const isHarborSite =
  window.location.hostname === "harborhedge.vercel.app" ||
  /^\/harbor(?:\/|$)/.test(window.location.pathname);
const RimSite = lazy(() => import("./rim/RimSite"));
const isRimSite = /^\/rim(?:\/|$)/.test(window.location.pathname);
const isSaeSite = /^\/sae(?:\/|$)/.test(window.location.pathname);

const root = createRoot(document.getElementById("root")!);

Promise.all([import("./index.css"), import("./corporate.css")]).then(() => {
    root.render(
      <StrictMode>
        {isHarborSite ? (
          <Suspense fallback={<div role="status">Loading Harbor & Hedge…</div>}><HarborSite /></Suspense>
        ) : isSaeSite ? (
          <SaeSite />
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
