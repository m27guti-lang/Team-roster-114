import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import MobileApp from "@/pages/MobileApp";

// Opciones del Toaster extraídas a constante para evitar recrear el
// objeto en cada render (perf nit).
const TOAST_OPTIONS = {
  style: {
    background: "#141414",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    borderRadius: "0",
  },
};

function App() {
  return (
    <div className="App min-h-screen bg-[#0A0A0A] text-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MobileApp />} />
        </Routes>
      </BrowserRouter>
      <Toaster theme="dark" position="top-center" toastOptions={TOAST_OPTIONS} />
    </div>
  );
}

export default App;
