import { BrowserRouter, Router, Routes, Route } from "react-router-dom";
import App from "./App";
import PostProfile from "./pages/PostProfile";
import Login from "./pages/Login";

function Routers() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/profile" element={<PostProfile />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routers;
