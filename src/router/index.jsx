import React from "react";
import { createBrowserRouter } from "react-router";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import TodoList from "../pages/TodoList";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "LoginPage",
        element: <LoginPage />,
      },

      {
        path: "Register",
        element: <RegisterPage />,
      },
      {
        path: "ToDoList",
        element: <TodoList />,
      },
    ],
  },
]);

export default router;
