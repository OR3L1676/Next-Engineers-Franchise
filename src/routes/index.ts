import { createBrowserRouter } from "react-router-dom";
import React from "react";
import Layout from "../layout/layout.tsx";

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
      { index: true, element: React.createElement("div", null, "home page") },
      {
        path: "progress",
        element: React.createElement("div", null, "progress page"),
      },
      {
        path: "workshops",
        element: React.createElement("div", null, "workshops page"),
      },
      {
        path: "contact",
        element: React.createElement("div", null, "contact page"),
      },
    ],
  },
]);
