import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Submit from "./pages/Submit";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/submit" element={<Submit />} />
    </Routes>
  );
}

export default App;
