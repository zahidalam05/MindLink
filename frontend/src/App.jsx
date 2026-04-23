import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SadPage from "./pages/SadPage";
import AnxiousPage from "./pages/AnxiousPage";
import ExhaustedPage from "./pages/ExhaustedPage";
import ExamStressPage from "./pages/ExamStressPage";
import LowMoodPage from "./pages/LowMoodPage";
import LonelyPage from "./pages/LonelyPage";
import ChatPage from "./pages/ChatPage";
import TalkToStrangers from "./pages/TalkToStrangers";
import Profile from "./pages/Profile";
import Developer from "./pages/Developer";

import AdminDashboard from "./pages/AdminDashboard";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sad" element={<SadPage />} />
        <Route path="/anxious" element={<AnxiousPage />} />
        <Route path="/exhausted" element={<ExhaustedPage />} />
        <Route path="/exam-stress" element={<ExamStressPage />} />
        <Route path="/low-mood" element={<LowMoodPage />} />
        <Route path="/lonely" element={<LonelyPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/talk-to-strangers" element={<TalkToStrangers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/developer" element={<Developer />} />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
