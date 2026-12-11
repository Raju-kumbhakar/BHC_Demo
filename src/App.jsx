import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { programmes } from "./Data";
import Home from "./components/Home";
import About from "./components/About";
import Programmes from "./components/Programme";
import ServicePage from "./components/SecvicePage";
import Institutions from "./components/Institutions";
import Corporates from "./components/Corporates";
import Individuals from "./components/Individuals";
import Contact from "./components/ContactSection";
import Enquiry from "./components/Enquiry";
import Privacy from "./components/Privacy";
import Layout from "./Layout";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        {programmes.filter((p) => !p.custom).map((p) => <Route key={p.slug} path={p.path} element={<ServicePage p={p} />} />)}
        <Route path="/enquire/:slug" element={<Enquiry />} />
        <Route path="/institutions" element={<Institutions />} />
        <Route path="/corporates" element={<Corporates />} />
        <Route path="/individuals" element={<Individuals />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        {/* old URLs */}
        <Route path="/programs" element={<Navigate to="/programmes" replace />} />
        <Route path="/for-institutions" element={<Navigate to="/institutions" replace />} />
        <Route path="/for-corporates" element={<Navigate to="/corporates" replace />} />
        <Route path="/for-individuals" element={<Navigate to="/individuals" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
export default App;
