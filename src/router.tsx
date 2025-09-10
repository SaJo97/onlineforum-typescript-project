import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Threads from "./pages/Threads";
import ThreadAction from "./pages/ThreadAction";
import ThreadDetailPage from "./pages/ThreadDetailPage";
import NotFound from "./utils/NotFound";
import Login from "./components/Login";
import Register from "./components/Register";
import AuthLayout from "./layouts/AuthLayout";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Threads />,
      },
      {
        path: "createThread",
        element: <ThreadAction />,
      },
      {
        path: "thread/:id",
        element: <ThreadDetailPage />,
      },
      {
        element: <AuthLayout />,
        children: [
          {
            path: "auth",
            element: <Login />,
          },
          {
            path: "auth/register",
            element: <Register />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
