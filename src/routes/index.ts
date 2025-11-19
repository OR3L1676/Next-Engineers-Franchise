import { createBrowserRouter } from "react-router-dom";
import React from "react";
import Layout from "../layout/layout.tsx";
import HomePage from "../pages/home/HomePage.tsx";
import PlansPage from "../pages/plans/Plans.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: React.createElement(Layout),
    errorElement: React.createElement(
      "div",
      null,
      "error while showing the page"
    ),
    children: [
      { index: true, element: React.createElement(HomePage) },
      {
        path: "progress",
        element: React.createElement(PlansPage),
      },
      {
        path: "workshops",
        element: React.createElement("div", null, "workshops page"),
      },
      {
        path: "contact",
        element: React.createElement("div", null, "contact page"),
      },

      // franchaisees routes
      {
        path: ":franchiseName/*",
        element: React.createElement("div", null, "franchaisees page"),
      },
    ],
  },
]);
