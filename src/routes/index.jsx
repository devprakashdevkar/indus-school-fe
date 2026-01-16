import React from "react";
import { Routes, Route } from "react-router-dom";
import AppRoutes from "./Routes";

const index = () => {
  return (
    <div id="app-routes-container">
      <Routes>
        {AppRoutes.map((route, index) => (
          <Route
            id={"app-routes-container" + index}
            key={"app-route-" + index}
            path={route.path}
            element={route.component}
          />
        ))}
      </Routes>
    </div>
  );
};

export default index;

