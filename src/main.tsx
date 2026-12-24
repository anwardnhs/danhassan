import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import SaeLoader from "./sae/SaeLoader";
import "./sae/loader.css";

const RimSite = lazy(() => import("./rim/RimSite"));
const SaeSite = lazy(() => Promise.all([
  import("./sae/SaeSite"),
  new Promise<void>(resolve => window.setTimeout(resolve, 1400)),
]).then(([site]) => site));
const isRimSite = /^\/rim(?:\/|$)/.test(window.location.pathname);
const isSaeSite = /^\/sae(?:\/|$)/.test(window.location.pathname);

const root = createRoot(document.getElementById("root")!);

Promise.all([import("./index.css"), import("./corporate.css")]).then(() => {
    root.render(
      <StrictMode>
        {isSaeSite ? (
          <Suspense fallback={<SaeLoader />}>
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
