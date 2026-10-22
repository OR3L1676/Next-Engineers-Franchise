import { createBrowserRouter } from "react-router-dom";
import React from "react";
import Layout from "../layout/layout.tsx";
import HomePage from "../pages/home/HomePage.tsx";
import PlansPage from "../pages/plans/Plans.tsx";
import AboutUs from "../pages/about-us/AboutUs.tsx";
import Workshop from "../pages/workshop/Workshop.tsx";
import Store from "../pages/store/Store.tsx";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      errorElement: React.createElement(
        "div",
        null,
        "error while showing the page",
      ),
      children: [
        { index: true, element: <HomePage /> },
        {
          path: "progress",
          element: <PlansPage />,
        },
        {
          path: "workshops",
          element: <Workshop />,
        },
        {
          path: "about",
          element: <AboutUs />,
        },
        // {
        //   path: "contact",
        //   element: <Contact />,
        // },
        {
          path: "store",
          element: <Store />,
          children: [
            {
              path: "success",
              element: React.createElement("div", null, "Payment Success Page"),
            },
            {
              path: "fail",
              element: React.createElement("div", null, "Payment Fail Page"),
            },
          ],
        },

        // franchaisees routes
        {
          path: ":franchiseName/*",
          element: React.createElement("div", null, "franchaisees page"),
        },
      ],
    },
  ],
  // The URL prefix comes from `base` in vite.config.ts. The trailing slash is
  // dropped so both /brasov and /brasov/ match.
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") },
);
