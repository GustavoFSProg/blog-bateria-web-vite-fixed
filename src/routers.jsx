import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import PostProfile from "./pages/PostProfile";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CadastroAdmin from "./pages/CastroAdmin";
import CadastroPost from "./pages/CastroPost";

function Routers() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/profile" element={<PostProfile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cadastro-admin" element={<CadastroAdmin />} />
        <Route path="/cadastro-post" element={<CadastroPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routers;
