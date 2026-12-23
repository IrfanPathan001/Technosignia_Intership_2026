
// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DestinationList from "./pages/DestinationList";
import DestinationDetails from "./pages/DestinationDetails";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DestinationList />} />
        <Route path="/destination/:id" element={<DestinationDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;