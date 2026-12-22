import { createRoot } from "react-dom/client";
import "np-calendar/styles.css";
import "./demo.css";
import Demo from "./Demo";
createRoot(document.getElementById("root")!).render(<Demo framework="React" />);
