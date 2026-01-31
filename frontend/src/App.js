import React from "react";
import "./App.css";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import HeroPremium from "./components/HeroPremium";
import AboutPremium from "./components/AboutPremium";
import Internship from "./components/Internship";
import ProjectsPremium from "./components/ProjectsPremium";
import SkillsPremium from "./components/SkillsPremium";
import Learning from "./components/Learning";
import AchievementsPremium from "./components/AchievementsPremium";
import GitHubSection from "./components/GitHubSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />
        <HeroPremium />
        <AboutPremium />
        <Internship />
        <ProjectsPremium />
        <SkillsPremium />
        <Learning />
        <AchievementsPremium />
        <GitHubSection />
        <Contact />
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
