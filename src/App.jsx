import React from "react";
import { services } from "./Data";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Programs from "./components/Programme";
import ServicePage from "./components/SecvicePage";
import Contact from "./components/ContactSection";
import Privacy from "./components/Privacy";
import Layout from "./Layout";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path={services.student.path} element={<ServicePage s={services.student} />} />
        <Route path={services.ttt.path} element={<ServicePage s={services.ttt} />} />
        <Route path={services.corporate.path} element={<ServicePage s={services.corporate} />} />
        <Route path={services.institutions.path} element={<ServicePage s={services.institutions} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
export default App;

