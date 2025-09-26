import "./App.css";
import Footer from "./components/footer";
import NavbarComponent from "./components/navbar";
import "./responsive.css";

// React Router
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Page 1
import Hero from "./page1/Hero";
import Robosec from "./page1/robosec";
import CalltoAction from "./page1/CalltoAction";

// Page 2 (sales)
import Hero2 from "./page2/Hero";
import Robosec2 from "./page2/robosec";
import CalltoAction2 from "./page2/CalltoAction";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <NavbarComponent />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Robosec />
                <CalltoAction />
              </>
            }
          />
          <Route
            path="/sales"
            element={
              <>
                <Hero2 />
                <Robosec2 />
                <CalltoAction2 />
              </>
            }
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
