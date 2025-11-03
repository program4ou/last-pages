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

// Page 3 (Finance)
import Hero3 from "./page3/Hero";
import Robosec3 from "./page3/robosec";
import CalltoAction3 from "./page3/CalltoAction";
// Page 3 (Hr)
import Hero4 from "./page4/Hero";
import Robosec4 from "./page4/robosec";
import CalltoAction4 from "./page4/CalltoAction";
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
             <Route
            path="/finance"
            element={
              <>
                <Hero3 />
                <Robosec3 />
                <CalltoAction3 />
              </>
            }
          />
           <Route
            path="/hr"
            element={
              <>
                <Hero4 />
                <Robosec4 />
                <CalltoAction4 />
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
