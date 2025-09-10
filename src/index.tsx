import React from "react";
import ReactDOM from "react-dom/client";
import "./assets/styles.css";
import { ThreadProvider } from "./context/threadContext";
import { CommentProvider } from "./context/commentContext";
import { RouterProvider } from "react-router";
import { router } from "./router";
import { AuthProvider } from "./context/authContext";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <AuthProvider>
      <CommentProvider>
        <ThreadProvider>
          <RouterProvider router={router} />
        </ThreadProvider>
      </CommentProvider>
    </AuthProvider>
  </React.StrictMode>
);
