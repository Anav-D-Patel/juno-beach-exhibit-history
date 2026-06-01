import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Handle GitHub Pages client-side routing redirect
(function() {
  const redirect = sessionStorage.redirect as string | undefined;
  delete sessionStorage.redirect;
  if (redirect && redirect !== location.href) {
    history.replaceState({}, '', redirect);
  }
})();

createRoot(document.getElementById("root")!).render(<App />);
