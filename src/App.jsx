import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import "./styles/App.css";

function App() {
  return (
    <>
      <ScrollToTop />
      <WhatsAppButton />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/projects/:slug" element={<ProjectDetails />} />

        <Route
          path="*"
          element={
            <main className="project-not-found">
              <h1>404 - Page Not Found</h1>
              <p>The page you're looking for doesn't exist.</p>
              <a href="/">Return to Homepage</a>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
