import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ForgotPassword from "./pages/ForgotPassword";
import ProjectsScreen from "./pages/ProjectsScreen";


function App() {
  return (
    <div className="App">
<React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/projects-screen" element={<ProjectsScreen />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>    </div>
  );
}

export default App;
