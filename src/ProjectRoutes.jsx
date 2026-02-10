import {BrowserRouter, Routes, Route} from "react-router";
import LandingPage from "./components/LandingPage";
import RestOrMatch from "./components/RestOrMatch";
import Matching from "./components/Matching";
import Success from "./components/Success";

import React from 'react'

/* The ProjectRoutes component defines the routing structure of the application,
   it uses the BrowserRouter component to enable client-side routing and the Routes and Route components to define the different routes and their corresponding components,
   it includes routes for the landing page, the rest or match selection, the matching process, and the success page */
const ProjectRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/rest-or-match" element={<RestOrMatch />} />
        <Route path="/matching" element={<Matching />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  )
}

export default ProjectRoutes