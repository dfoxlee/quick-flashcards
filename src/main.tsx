import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { FlashcardsProvider } from "./contexts/flashcardsContext.tsx";

import "./index.css";

createRoot(document.getElementById("root")!).render(
   <FlashcardsProvider>
      <App />
   </FlashcardsProvider>,
);
