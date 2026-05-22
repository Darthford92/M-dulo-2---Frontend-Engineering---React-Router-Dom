import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NotFound from "./components/NotFound.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import Child from "./pages/Child.jsx";
import SinglePost from "./components/SinglePost.jsx";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/child",
        element: <Child />,
      },
      {
        path: "/:slug",
        element: <SinglePost />,
      },
    ],
  },
  {
    path: "/login",
    element: <>LOGIN</>,
  },
  {
    element: <NotFound />,
    path: "*",
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
