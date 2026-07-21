import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./component/pages/about/Home";
import SingIn from "./component/pages/SingIn";
import SingUp from "./component/pages/SingUp";
import Pricing from "./component/pages/Pricing";
import AboutUs from "./component/pages/AboutUs";
import Team from "./component/pages/Team";
import Careers from "./component/pages/Careers";
import CareerDetails from "./component/pages/CareerDetails";
import ContactsUs from "./component/pages/ContactsUs";
import CoreFeatures from "./component/pages/CoreFeatures";
import AdminDashboard from "./component/pages/AdminDashboard";
import ResetPassword from "./component/pages/ResetPassword";
import OurProject from "./component/pages/OurProject";
import ProjectDetails from "./component/pages/ProjectDetails";
import TestimonialsPage from "./component/pages/TestimonialsPage";
import Download from "./component/pages/Download";

import QuestionsAnswers from "./component/QuestionsAnswers";
import Help from "./component/pages/Help";
import Error from "./component/pages/Error";
import Blog from "./component/pages/Blog";
import SingleBlog from "./component/pages/SingleBlog";
import ColorMode from "./component/ColorMode";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useStore } from "./Stores/color.store";

function App() {
  const { darkMode, applyDarkMode } = useStore();

  // create theme
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      ...(darkMode
        ? {
            background: { default: "#121212", paper: "#1e1e1e" },
            text: { primary: "#ffffff" },
          }
        : {
            background: { default: "#fafafa", paper: "#ffffff" },
            text: { primary: "#000000" },
          }),
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <ColorMode toggleTheme={applyDarkMode} darkMode={darkMode} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/singIn" element={<SingIn />} />
          <Route path="/login" element={<SingUp />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/team" element={<Team />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/career-details" element={<CareerDetails />} />
          <Route path="/contacts-us" element={<ContactsUs />} />
          <Route path="/core-features" element={<CoreFeatures />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/our-project" element={<OurProject />} />
          <Route path="/project" element={<ProjectDetails />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/download" element={<Download />} />
          <Route path="/faq" element={<QuestionsAnswers />} />
          <Route path="/help" element={<Help />} />
          <Route path="/error" element={<Error />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blog" element={<SingleBlog />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
