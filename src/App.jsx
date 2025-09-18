
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FormPage from "./pages/FormPage";
import SubmissionsPage from "./pages/SubmissionsPage";
import { Container } from "./styles/styles";

const App = () => (
  <Router>
    <Container>
      <nav>
        <Link to="/">Form</Link> | <Link to="/submissions">Submissions</Link>
      </nav>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/submissions" element={<SubmissionsPage />} />
      </Routes>
    </Container>
  </Router>
);

export default App;
