import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Query from "./pages/Query";
import Portfolio from "./pages/Portfolio";
import Strategies from "./pages/Strategies";
import Settings from "./pages/Settings";

import "./index.css";
import Layout from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="query" element={<Query />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="strategies" element={<Strategies />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
